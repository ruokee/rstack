# Glossary

## Domain discovery

- **Domain (领域)**: An area of knowledge or activity, such as order fulfillment.
- **Problem Domain (问题域)**: The activities, concepts, rules, and constraints you need to understand to solve a class of problems. For partial cancellation, find out who can stop shipment, how many units they can cancel, and when a refund becomes due. See [Explore domain knowledge](./discovery/knowledge.md).
- **Problem Space (问题空间)**: The problem viewed in terms of participants' goals and constraints. Can the warehouse still ship after support accepts a cancellation request?
- **Solution Space (解空间)**: The possible ways to meet the requirements and the tradeoffs they entail. Examples include serializing requests per order or using conditional writes to coordinate shipment and cancellation.
- **Domain Model (领域模型)**: A selection of domain concepts, relationships, and rules organized for a purpose. Fulfillment tracks what remains to ship. Accounting tracks which payments to return.
- **Knowledge Crunching (知识消化)**: The process of refining a model together through examples from the work, competing explanations, and feedback from implementation. A case that defies the old explanation often leads to a better one.
- **Ubiquitous Language (共同语言)**: The language participants use to discuss, document, and implement work within a shared model. Ask two people to decide whether shipment may proceed when an order is “cancelled.” See [Build a ubiquitous language](./discovery/language.md).

## Model boundaries

- **Subdomain (子域)**: A part of a domain organized around related knowledge and activities, such as pricing. See [Distill subdomains](./strategic/subdomains.md).
- **Core Domain (核心域)**: Domain knowledge central to an organization's distinct advantage and worth mastering. Its highest-volume activity may be well served by a standard solution.
- **Supporting Subdomain (支撑子域)**: Business-specific knowledge and activities that support the core work, such as managing quote approvals for a distinctive pricing process.
- **Generic Subdomain (通用子域)**: An area where a widely available solution meets the current need. Standard settlement can be generic even when every sale depends on it.
- **Distillation (战略提炼)**: Identifying the knowledge most valuable to the current strategy and focusing modeling effort so people can find and change the core concepts.
- **Bounded Context (限界上下文)**: The boundary within which a model and its language have a consistent meaning. One subdomain can inform several models, and a single process can host several contexts. See [Define bounded contexts](./strategic/bounded-contexts.md).
- **Context Map (上下文图)**: A description of how models meet, which decisions constrain others, and who translates between them. Upstream decisions constrain downstream work even when data flows both ways. See [Map context relationships](./strategic/context-mapping.md).
- **Anticorruption Layer (防腐层)**: A translation boundary that protects the consuming model's own meanings and rules. An external `CLOSED` can mean settlement or termination. Only confirmed settlement warrants `Paid`.
- **Published Language (发布语言)**: A documented language for exchanging information, including what each field means. For example, parties may agree that `settledAt` records when the provider confirmed settlement.
- **Shared Kernel (共享内核)**: A small part of the domain model and its implementation maintained jointly by several contexts. Participants coordinate changes and check their effects together.

## Identity

- **Entity (实体)**: An object distinguished by its continuing identity. Two orders with identical contents can be cancelled separately. See [Model identity](./tactical/identity.md).
- **Identity (身份)**: What makes something the same thing across changes. An order can retain its identity when its delivery address changes.
- **Identifier (标识符)**: A value that identifies an object within a scope. An order number unique within a merchant needs the merchant's identity for a cross-merchant lookup.
- **Value Object (值对象)**: An object interchangeable with another of the same meaning under the relevant attributes and comparison rules. Two amounts with the same currency and numerical value can represent the same money value.
- **Reconstitution (对象重建)**: Restoring the identity and state of an existing domain object from recorded facts. Loading an order can allocate a new instance in memory. The original placement remains the single business occurrence. See [Model the lifecycle](./tactical/lifecycle.md).

## Responsibility for rules

- **Invariant (不变量)**: A condition that must hold at specified boundaries and times. After each fulfillment commit, shipped and confirmed-cancelled quantities together must be at most the quantity ordered.
- **Consistency Boundary (一致性边界)**: The facts that a change must keep consistent together. A shared credit limit applies across all accepted reservations still outstanding.
- **Aggregate (聚合)**: A group of domain objects treated as a unit of change to preserve related invariants. The commitments they must keep together guide the boundary. See [Define aggregates](./tactical/aggregates.md).
- **Aggregate Root (聚合根)**: The entity that identifies the aggregate and coordinates changes requested from outside. A credit account can decide whether to accept another reservation for an order.
- **Optimistic Concurrency Control (乐观并发控制)**: Making a decision from the facts read and checking for conflicts at commit. A retry after a version conflict requires a fresh decision against current facts.
- **Domain Service (领域服务)**: A significant operation named in domain terms whose responsibility has no natural home on an individual entity or value object. See [Place domain behavior](./tactical/behavior.md).
- **Specification (规约)**: A condition for deciding whether a candidate meets a business requirement. A delivery specification sets time and temperature limits. A route finder searches for qualifying routes.
- **Repository (仓储)**: A collection-like interface to find and save aggregate roots using domain criteria. Callers also need to know when saving commits the changes.
- **Unit of Work (工作单元)**: A mechanism for tracking changes to objects during a piece of work and coordinating their commit. Atomicity depends on the participating resources and protocol.

## Business facts

- **Command (命令)**: A request to act, such as a request to cancel three units. The recipient may refuse it.
- **Domain Event (领域事件)**: A fact that has occurred and matters to domain participants. Accepting a request and confirming cancellation are distinct occurrences. See [Represent domain events](./tactical/events.md).
- **Integration Event (集成事件)**: A fact expressed to other contexts under a published contract. The publisher identifies the meanings and fields that require compatibility.
- **Message (消息)**: A unit of communication that may carry a command or event. Several deliveries can refer to one occurrence.
- **Transactional Outbox (事务发件箱)**: A pattern that saves a business change and an outgoing message in one transaction. A relay sends the message. A failure between sending and recording progress may cause redelivery.
- **Idempotent Consumer (幂等消费者)**: A consumer for which processing the same message repeatedly has the same business effect as processing it once within the stated scope. Repeated delivery of one refund confirmation settles the obligation once.

## Model evolution

- **Making Implicit Concepts Explicit (隐含概念显式化)**: Giving a name and rules to a distinction buried in repeated conditions, exceptions, or verbal explanations. One example is recognizing a refund obligation in payment and cancellation records. See [Evolve the model](./modeling/evolution.md).
- **Deep Model (深层模型)**: A model that captures the distinctions and relationships behind important domain decisions. Separating the amount due from the amount refunded explains how much the customer is still owed.
- **Refactoring Toward Deeper Insight (向更深层认识重构)**: Refining a model and its expression in code as domain understanding deepens. A change of business policy calls for a separate account of its scope and effects.
