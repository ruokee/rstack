---
name: code-design
description: 设计或重构代码、设计类型和状态表示、定义接口、选择数据的物理布局、诊断结构问题、在既定迁移范围内规划切换时使用。
metadata:
  version: "1.0.10"
---

# 代码设计

从使用处判断设计。正确调用一次操作，或改动一条规则，使用者得额外知道、记住、检查和同步维护什么？把这份工作交给能够可靠完成它的最小单元。也要算上实现者新增的维护工作和运行时成本。查找一种做法的专业名称，或辨别别名、新类型和取值约束时，见[术语表](./glossary.md)。

## 先写一次调用

跟着一个真实输入走到结果和调用者的下一步。设计新代码时，在接入位置写出预期用法。再找一个会改变答案的例子。按委托决定交付到哪一步：解释问题、提出设计，或实施已授权的变更。

例如，一个调用者打开报表文件、逐行写入、关闭文件，随后报告成功。另一个调用者把多份报表写进同一条流。把 `close` 移进写行函数，第一处调用会更短。第二份报表却会写入已关闭的流。先写出两种用法：`save_report(path, rows)` 持有文件，委托 `write_report(out, rows)` 借用流写入。再问一句，写到一半失败时，读者会看到什么？释放文件和发布完整报表各自需要相应的机制。

业务术语会改变答案时，找一个让两种理解产生不同结果的输入，用[领域建模](skill://domain-driven-design/discovery/language.md)澄清含义。决定哪些事项要向调用者保证、哪些留给实现者选择时，读 [leave breathe](skill://engineering-judgment/principles/leave-breathe.md)。

准备为配置项或参数加检查、收窄类型时，先读[契约范围](skill://engineering-judgment/principles/contract-scope.md)。区分参数类型和契约定义域。判断调用方应满足哪项前置条件，哪些输入要求实现明确响应。多个构造入口或副作用需要比较时，读[保证的建立](skill://engineering-judgment/references/guarantees.md)，先确定要保护的性质，再设计类型。

## 找到调用者反复做的判断

按当前操作需要决定的事项选读。局部改动可以只处理一个问题。

- **哪些关系要传到下一步？** 反复判空、强转、传反参数、按分支拆出同一组字段时，读[类型设计](./type-design/overview.md)。追查反复补救的原因见[既有类型](./type-design/existing-types.md)，追查校验结论在哪里丢失或过期见[保证的传递](./type-design/guarantees.md)。要选语言机制时直达 [Python](./type-design/python.md) 或 [Rust](./type-design/rust.md)。
- **哪些事实要保存？** 判断身份、基数、权威值、投影、转换或物理布局时，读[数据建模](./approaches/data-modeling.md)。按列扫描可以只改变存储布局，沿用公开类型。
- **一次调用承诺什么？** 参数、失败结果、执行顺序和可观察成本见[接口](./interfaces.md)。Rust 参数该借用还是移交、结果该返回视图还是独立值，见[所有权选择](./type-design/rust-ownership.md)。获取、移交、取消、完成和清理责任见[资源生命周期](./approaches/resource-lifecycle.md)。
- **谁能做下一次变更？** 区分合法快照和合法历史见 [Rust 任务状态](./type-design/job-state.md)。合法转移和守卫见[状态机](./approaches/state-machine.md)，发布的事实和投递语义见[事件驱动](./approaches/event-driven.md)，调度、取消和在途工作上限见[异步并发](./approaches/async-concurrency.md)。用户明确要求建模状态或检查事件交错时，可用实验包 `statechart`。
- **规则放在哪里？** 找到知道输入、能够执行规则、随规则一起变化的模块。要改动现有边界或在既定范围内规划切换时，读[既有代码](./existing-code.md)。从含义模糊的结果迁移到带载荷变体的完整过程见[批量导入](./type-design/worked-example.md)。

## 把规则交给能维持它的操作

找到第一次掌握足够信息的位置，作出判断，把结论以接收方能直接使用的形式传下去。再试另一条构造路径、共享别名、重新加载、并发写入或两次外部操作之间的失败。若保证会失效，指出哪项操作能重新建立它，或告诉调用者何时需要重查。

订单可以带着已验证的购买数量。库存查询反映的是查询时的余量。两个订单可能同时争抢最后一件商品时，由能按并发规则预留库存的操作决定归属。再用预留凭据的类型说明取消时释放哪一笔。检查调用者丢失响应后还能怎样处理。

按结构能承担的工作选择表达：

- 短流程可以直接写成[命令式操作](./approaches/imperative.md)。同一策略用于不同外部操作时，可提取[纯计算](./approaches/functional-core.md)。由解释器统一定义规则含义时，可采用[声明式表达](./approaches/declarative.md)。
- 让[对象](./approaches/object-oriented.md)控制相关状态的修改，让模块承担各调用方原本要自行推导的决定。试着拿掉这层边界，列出各调用方要接回哪些工作。参见[深模块](./design-principles/deep-modules.md)、[GRASP](./design-principles/grasp.md)、[Tell Don't Ask](./design-principles/tell-dont-ask.md) 和[迪米特法则](./design-principles/law-of-demeter.md)。
- 实现会替换时，写出两种实现都要维持的行为。决定谁定义契约，谁选择实现。参见 [SOLID](./design-principles/solid.md)、[依赖倒置](./design-principles/dependency-inversion.md)和[组合优于继承](./design-principles/composition-over-inheritance.md)。

## 比较剩下的工作

用同一组成功和失败用例比较最简单的用法与拟议设计。用确实会改变选择的一条需求解释何时值得增加结构，再问取消这条要求能简化什么。改一条规则时，哪些调用方、表示和测试得跟着改？区分[共享知识](skill://engineering-judgment/principles/dry.md)和[偶然相似](skill://engineering-judgment/principles/rule-of-three.md)。移除只换名转发的层。判断复杂度见 [KISS](skill://engineering-judgment/principles/kiss.md)，判断预留的灵活性见 [YAGNI](skill://engineering-judgment/principles/yagni.md)。两条流程或配置需要共享到某一边界时，读[变化与共享](skill://engineering-judgment/references/change.md)。

转换、分配、复制、缓冲区保留、动态分派、I/O 和任务数会影响选择时，算清实际工作量。一次 `save_report` 调用可能把整份报表留在内存中。按真实负载和失败语义选择缓冲、流式写入或先写临时文件再发布。

给出最终调用、它依赖的规则、谁负责维持规则，以及失败后的下一步。举一个会暴露违约的例子。例外反复增加时，回到边界背后的假设。判断候选质量见 [code-quality](skill://code-quality)，审查迁移见[变更安全性](skill://code-quality/code/change-safety.md)。设计取证方法时用 [verification-engineering](skill://verification-engineering)。

## 按问题查设计模式

先写出语言本身就支持的直接用法。一次只改变一条要求，指出哪次调用因此出错，或哪项工作开始反复出现。再比较设计模式能接走什么责任。撤掉这条要求时，也试着撤掉对应的结构。

- 构造：用[工厂](./design-patterns/factory.md)选择产品，用[抽象工厂](./design-patterns/abstract-factory.md)选择兼容的一组产品，用[构建器](./design-patterns/builder.md)积累选项。
- 行为：替换[策略](./design-patterns/strategy.md)，按[状态](./design-patterns/state.md)组织行为，或用[访问者](./design-patterns/visitor.md)为已知节点增加操作。
- 边界：用[适配器](./design-patterns/adapter.md)转换契约，用[装饰器](./design-patterns/decorator.md)包装操作，或用[外观](./design-patterns/facade.md)协调子系统。
- 交付：用[命令](./design-patterns/command.md)分开请求和执行，或用[观察者](./design-patterns/observer.md)定义订阅关系。
- 持久化：用[仓储](./design-patterns/repository.md)表达查询，或用[工作单元](./design-patterns/unit-of-work.md)协调一组受跟踪的修改。
