# Building a readable engineering poster

## Select the panels

Start with a landscape layout for a wide system. Use a title that names the operation, a small version or scope label if known, and a legend near the first diagram. Keep one dominant path visible across the page. Add panels only when the reader can use them to answer a second question.

| Reader's question | Useful panel | Evidence to inspect |
|---|---|---|
| Where does a request enter? | Callers, entry points, processing, outputs | Router registration, CLI dispatcher or event binding |
| What crosses each boundary? | Short table of records, keys and producers | Schema, types and actual fields sent |
| Which step happens later? | Trigger, queue, consumer and completion signal | Enqueue site, worker registration and acknowledgement code |
| Why did this result win? | Decision rule or scoring example with units | Branch conditions, implementation, defaults and tests |
| What survives a restart? | Session, cache, persistent and derived state | Storage writes, TTL, cleanup and rebuild behavior |
| How is a result derived? | Layers with input, transformation and output | Producer and reader for each layer |
| How do I call it? | Interfaces with commands or routes | Registered public surface and versioned documentation |
| How do I check it is running? | Minimal boot sequence and expected signal | Startup code, configuration and actual run output when available |

For a print-style sheet, try a faint grid, dark linework, orthogonal connectors and generous gutters. Use bold headings, short monospace labels and aligned columns. Number sections only when the sequence helps navigation. Remove a panel if it would duplicate the topology.

## Encode one distinction

A useful legend can pair a solid blue line labeled "request" with a dashed amber line labeled "background job". Use neutral borders for groups. Keep the line styles consistent everywhere, including the legend.

Choose a distinction the source establishes, such as persistent versus temporary state, cache hit versus miss, or local versus external processing. A local operation may cost money. A network call may be required. Do not use the same color to imply all of these properties.

## Worked trace

Assume the supplied design states that a client posts an export request, the API enqueues a job and returns a job ID, and a worker writes a file to object storage. The design says nothing about polling or notifications.

| From | Action | To | Path |
|---|---|---|---|
| Client | Request export | API | Request |
| API | Enqueue job | Queue | Request |
| API | Return job ID | Client | Request |
| Queue | Deliver job | Worker | Background job |
| Worker | Write file | Object storage | Background job |

**Example prompt**

> Create one landscape PNG titled "Export a file". Place Client and API on the left, Queue at center, Worker and Object storage on the right. Use a solid blue arrow from Client to API labeled "Request export" and another from API to Queue labeled "Enqueue job". Draw a separate solid return arrow from API to Client labeled "Return job ID". Use dashed amber arrows from Queue to Worker labeled "Deliver job" and Worker to Object storage labeled "Write file". Put the legend "Solid blue = request" and "Dashed amber = background job" above the flow. Use large black labels on a light background. Include only these nodes and edges.

**Readback check**

Follow the return arrow. The client receives a job ID. An arrow returning the file to the client would introduce behavior absent from the design. Check that the "Write file" arrow runs from Worker to Object storage. The design gives no evidence about which processes share a host.
