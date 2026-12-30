#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import * as markdownPlugin from "prettier/plugins/markdown";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const languageRoots = [
  { key: "en", root: "skills", experimentalRoot: "experimental/skills", readme: "README.md" },
  { key: "zh", root: "skills-zh", experimentalRoot: "experimental/skills-zh", readme: "README.zh.md" },
];

const errors = [];
const packageNames = new Map();
const stats = {
  packages: 0,
  markdownFiles: 0,
  relativeLinks: 0,
  skillUris: 0,
  readmeEntries: 0,
};

function report(file, line, message, actual, expected) {
  const location = line == null ? file : `${file}:${line}`;
  errors.push(`${location}: ${message}; actual: ${actual}; expected: ${expected}`);
}

function toPosix(filePath) {
  return filePath.split(path.sep).join("/");
}

function listDirectories(relativeDir) {
  const absoluteDir = path.join(repoRoot, relativeDir);
  if (!fs.existsSync(absoluteDir)) {
    report(relativeDir, null, "directory is missing", "missing", `${relativeDir}/`);
    return [];
  }

  return fs
    .readdirSync(absoluteDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function listMarkdownFiles(absoluteDir) {
  const files = [];
  const entries = fs.readdirSync(absoluteDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const absolutePath = path.join(absoluteDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listMarkdownFiles(absolutePath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(absolutePath);
    }
  }

  return files;
}

function parseScalar(raw) {
  const trimmed = raw.trim();
  if (trimmed.length >= 2) {
    const first = trimmed[0];
    const last = trimmed[trimmed.length - 1];
    if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
      return trimmed.slice(1, -1);
    }
  }
  return trimmed;
}

function readFrontmatter(file, content) {
  const lines = content.split(/\r?\n/);
  if (lines[0] !== "---") {
    report(file, 1, "SKILL.md is missing YAML frontmatter", "missing opening ---", "frontmatter starting with ---");
    return { name: null, nameLine: null, version: null, versionLine: null };
  }

  let endLine = -1;
  for (let index = 1; index < lines.length; index += 1) {
    if (lines[index] === "---") {
      endLine = index;
      break;
    }
  }
  if (endLine === -1) {
    report(file, 1, "SKILL.md frontmatter is not closed", "missing closing ---", "frontmatter ending with ---");
    return { name: null, nameLine: null, version: null, versionLine: null };
  }

  let name = null;
  let nameLine = null;
  let version = null;
  let versionLine = null;
  let inMetadata = false;

  for (let index = 1; index < endLine; index += 1) {
    const line = lines[index];
    if (/^\S/.test(line)) {
      inMetadata = /^metadata:\s*$/.test(line);
      const match = line.match(/^name:\s*(.*?)\s*$/);
      if (match && name === null) {
        name = parseScalar(match[1]);
        nameLine = index + 1;
      }
      continue;
    }

    if (inMetadata) {
      const match = line.match(/^\s+version:\s*(.*?)\s*$/);
      if (match && version === null) {
        version = parseScalar(match[1]);
        versionLine = index + 1;
      }
    }
  }

  return { name, nameLine, version, versionLine };
}

function parseMarkdown(file, content) {
  return markdownPlugin.parsers.markdown.parse(content, { filepath: file, originalText: content });
}

function collectCommentTailLinks(node, links) {
  if (node.type !== "html" || typeof node.value !== "string" || !node.value.includes("<!--")) {
    return;
  }

  const startLine = node.position?.start?.line ?? 1;
  const lines = node.value.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const closing = line.lastIndexOf("-->");
    if (closing === -1) {
      continue;
    }

    const tail = line.slice(closing + 3);
    if (!tail.trim()) {
      continue;
    }

    const tailAst = parseMarkdown("comment-tail.md", tail);
    for (const link of collectLinks(tailAst)) {
      links.push({ line: startLine + index, target: link.target });
    }
  }
}

function collectLinks(node, links = []) {
  if (!node || typeof node !== "object") {
    return links;
  }
  if ((node.type === "link" || node.type === "image" || node.type === "definition") && typeof node.url === "string") {
    links.push({ line: node.position?.start?.line ?? 1, target: node.url });
  }
  if (node.type === "html") {
    collectCommentTailLinks(node, links);
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      collectLinks(child, links);
    }
  }
  return links;
}

function textContent(node) {
  if (!node || typeof node !== "object") {
    return "";
  }
  if (typeof node.value === "string") {
    return node.value;
  }
  if (Array.isArray(node.children)) {
    return node.children.map((child) => textContent(child)).join("");
  }
  return "";
}

function leadingLink(listItem) {
  const firstBlock = listItem.children?.[0];
  if (!firstBlock || firstBlock.type !== "paragraph") {
    return null;
  }
  const firstInline = firstBlock.children?.[0];
  if (!firstInline || firstInline.type !== "link" || typeof firstInline.url !== "string") {
    return null;
  }
  return firstInline;
}

function isExternalTarget(target) {
  return (
    target.startsWith("#") ||
    target.startsWith("/") ||
    target.startsWith("//") ||
    /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(target)
  );
}

function checkRelativeLink(language, packageName, file, line, target) {
  const rawPath = target.split(/[?#]/)[0];
  if (!rawPath) {
    return;
  }

  const packageDir = path.join(repoRoot, language.root, packageName);
  const targetPath = path.resolve(path.dirname(path.join(repoRoot, file)), rawPath);
  const relativeToPackage = path.relative(packageDir, targetPath);

  if (relativeToPackage.startsWith("..") || path.isAbsolute(relativeToPackage)) {
    report(
      file,
      line,
      "relative link leaves the package directory",
      target,
      `a path within ${language.root}/${packageName}/`,
    );
    return;
  }

  if (!fs.existsSync(targetPath)) {
    const expected = toPosix(path.relative(repoRoot, targetPath));
    report(file, line, "relative link target does not exist", target, expected);
  }
}

function checkSkillUri(language, file, line, target) {
  const uriPath = target.slice("skill://".length).split(/[?#]/)[0];
  const segments = uriPath.split("/");
  const skillName = segments[0];
  const rest = segments.slice(1).join("/");

  if (!skillName || segments.some((segment) => segment === "." || segment === "..")) {
    report(file, line, "skill URI is malformed", target, "skill://<package>[/<path>]");
    return;
  }

  let packageRoot = null;
  for (const root of [language.root, language.experimentalRoot]) {
    const candidate = path.join(repoRoot, root, skillName);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
      packageRoot = root;
      break;
    }
  }

  const relativeTarget = rest ? `${skillName}/${rest}` : `${skillName}/SKILL.md`;
  const expectedFormal = `${language.root}/${relativeTarget}`;
  const expectedExperimental = `${language.experimentalRoot}/${relativeTarget}`;

  if (!packageRoot) {
    report(file, line, "skill URI package does not exist", target, `${expectedFormal} or ${expectedExperimental}`);
    return;
  }

  const expectedTarget = `${packageRoot}/${relativeTarget}`;
  if (!fs.existsSync(path.join(repoRoot, expectedTarget))) {
    report(file, line, "skill URI target does not exist", target, expectedTarget);
  }
}

function checkKeywords(directory) {
  const file = `${directory}/keywords.yaml`;
  const source = path.join(repoRoot, file);
  if (!fs.existsSync(source)) return;
  const content = fs.readFileSync(source, "utf8");
  let keywords;
  try {
    keywords = parse(content)?.keywords;
  } catch (error) {
    report(file, null, "invalid keyword file", error.message, "valid YAML");
    return;
  }
  if (!Array.isArray(keywords) || keywords.some((word) => typeof word !== "string" || !word.trim())) {
    report(file, null, "invalid keywords", JSON.stringify(keywords), "a list of nonblank strings");
  }
}

function checkPackages() {
  const packageInfo = new Map();

  for (const language of languageRoots) {
    const names = listDirectories(language.root);
    packageNames.set(language.key, names);

    for (const name of names) {
      stats.packages += 1;
      const directory = `${language.root}/${name}`;
      checkKeywords(directory);
      const skillFile = `${directory}/SKILL.md`;
      const absoluteSkillFile = path.join(repoRoot, skillFile);
      const info = { language, name, directory, skillFile, frontmatter: null };
      packageInfo.set(`${language.key}/${name}`, info);

      if (!fs.existsSync(absoluteSkillFile)) {
        report(directory, null, "formal package is missing SKILL.md", "missing", skillFile);
        continue;
      }

      const content = fs.readFileSync(absoluteSkillFile, "utf8");
      const frontmatter = readFrontmatter(skillFile, content);
      info.frontmatter = frontmatter;

      if (!frontmatter.name) {
        report(skillFile, frontmatter.nameLine ?? 1, "frontmatter name is missing", "missing", name);
      } else if (frontmatter.name !== name) {
        report(
          skillFile,
          frontmatter.nameLine,
          "frontmatter name does not match the package directory",
          frontmatter.name,
          name,
        );
      }

      if (!frontmatter.version) {
        report(
          skillFile,
          frontmatter.versionLine ?? 1,
          "metadata version is missing",
          "missing",
          "a version in metadata.version",
        );
      }
    }
  }

  const [english, chinese] = languageRoots;
  const englishNames = new Set(packageNames.get(english.key));
  const chineseNames = new Set(packageNames.get(chinese.key));

  for (const name of englishNames) {
    if (!chineseNames.has(name)) {
      report(
        `${english.root}/${name}`,
        null,
        "formal package is missing its Chinese counterpart",
        "missing",
        `${chinese.root}/${name}/SKILL.md`,
      );
    }
  }
  for (const name of chineseNames) {
    if (!englishNames.has(name)) {
      report(
        `${chinese.root}/${name}`,
        null,
        "formal package is missing its English counterpart",
        "missing",
        `${english.root}/${name}/SKILL.md`,
      );
    }
  }

  for (const name of englishNames) {
    if (!chineseNames.has(name)) {
      continue;
    }
    const englishInfo = packageInfo.get(`${english.key}/${name}`);
    const chineseInfo = packageInfo.get(`${chinese.key}/${name}`);
    const englishVersion = englishInfo.frontmatter?.version;
    const chineseVersion = chineseInfo.frontmatter?.version;
    if (englishVersion && chineseVersion && englishVersion !== chineseVersion) {
      report(
        englishInfo.skillFile,
        englishInfo.frontmatter.versionLine,
        `bilingual version differs from ${chineseInfo.skillFile}:${chineseInfo.frontmatter.versionLine}`,
        `en=${englishVersion}, zh=${chineseVersion}`,
        "the same version in both language packages",
      );
    }
  }

  for (const language of languageRoots) {
    for (const name of packageNames.get(language.key)) {
      const packageDir = path.join(repoRoot, language.root, name);
      if (!fs.existsSync(packageDir)) {
        continue;
      }

      for (const absoluteFile of listMarkdownFiles(packageDir)) {
        const file = toPosix(path.relative(repoRoot, absoluteFile));
        const ast = parseMarkdown(file, fs.readFileSync(absoluteFile, "utf8"));
        stats.markdownFiles += 1;

        for (const link of collectLinks(ast)) {
          if (link.target.startsWith("skill://")) {
            stats.skillUris += 1;
            checkSkillUri(language, file, link.line, link.target);
          } else if (!isExternalTarget(link.target)) {
            stats.relativeLinks += 1;
            checkRelativeLink(language, name, file, link.line, link.target);
          }
        }
      }
    }
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function checkReadme(language) {
  const absoluteReadme = path.join(repoRoot, language.readme);
  const ast = parseMarkdown(language.readme, fs.readFileSync(absoluteReadme, "utf8"));
  const entries = [];
  let inSkills = false;
  let inFormalSection = false;
  let passedExperimental = false;
  let skillsHeadingLine = null;

  for (const node of ast.children) {
    if (node.type === "heading") {
      const level = node.depth;
      const title = textContent(node).trim();
      if (level <= 2) {
        inSkills = level === 2 && title === "Skills";
        inFormalSection = false;
        passedExperimental = false;
        if (inSkills) {
          skillsHeadingLine = node.position?.start?.line ?? 1;
        }
        continue;
      }
      if (inSkills && level === 3) {
        if (/experimental|实验/i.test(title)) {
          passedExperimental = true;
          inFormalSection = false;
        } else {
          inFormalSection = !passedExperimental;
        }
      }
      continue;
    }

    if (!inSkills || !inFormalSection || node.type !== "list") {
      continue;
    }

    for (const item of node.children ?? []) {
      if (item.type !== "listItem") {
        continue;
      }
      const link = leadingLink(item);
      if (!link) {
        continue;
      }
      entries.push({ line: link.position?.start?.line ?? item.position?.start?.line ?? 1, target: link.url });
    }
  }

  stats.readmeEntries += entries.length;
  const formalPackages = new Set(packageNames.get(language.key));
  const seen = new Map();
  const pattern = new RegExp(`^(?:\\.\\/)?${escapeRegExp(language.root)}\\/([^/]+)\\/SKILL\\.md$`);

  for (const entry of entries) {
    const targetPath = entry.target.split(/[?#]/)[0];
    const match = targetPath.match(pattern);
    if (!match) {
      report(
        language.readme,
        entry.line,
        "formal package navigation entry does not link to a formal package SKILL.md",
        entry.target,
        `./${language.root}/<package>/SKILL.md`,
      );
      continue;
    }

    const name = match[1];
    if (!formalPackages.has(name)) {
      report(
        language.readme,
        entry.line,
        "formal package navigation lists a package that is not in the repository",
        entry.target,
        `a package directory under ${language.root}/`,
      );
      continue;
    }

    if (seen.has(name)) {
      report(
        language.readme,
        entry.line,
        `formal package navigation lists ${name} more than once (first listed at line ${seen.get(name)})`,
        entry.target,
        `one navigation entry for ${name}`,
      );
      continue;
    }
    seen.set(name, entry.line);
  }

  for (const name of packageNames.get(language.key)) {
    if (!seen.has(name)) {
      report(
        language.readme,
        skillsHeadingLine,
        "formal package navigation is missing a package",
        `missing ${name}`,
        `./${language.root}/${name}/SKILL.md`,
      );
    }
  }
}

checkPackages();
for (const language of languageRoots) {
  checkReadme(language);
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  console.error(`Formal package check failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log(
  `Formal package check passed: ${stats.packages} packages, ${stats.markdownFiles} Markdown files, ${stats.relativeLinks} relative links, ${stats.skillUris} skill URIs, ${stats.readmeEntries} README entries.`,
);
