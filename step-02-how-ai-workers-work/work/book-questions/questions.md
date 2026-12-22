# Book questions: step-02-how-ai-workers-work

> 📖 The *Check yourself* questions from the book lessons this step's Learn first section names, copied by code on 2026-12-22 (UTC), with the book's own answers.

**1.** In an agent loop, what does the model send back when it needs an invoice list? *Choose one.*

- **A.** A command that the API server runs on the connector for you, then reports back
- **B.** An error, because models cannot use connectors
- **C.** A request naming a tool and its inputs, which your code may run
- **D.** The invoice list itself, fetched from the connector during the call

**2.** Ana's question needs exactly one tool call. How many model calls does the loop make? *Choose one.*

- **A.** Three: one to plan the work, one to call the tool, and one to answer
- **B.** One, because the tool runs inside that same model call before it answers
- **C.** It depends only on the length of the question, not on the tools it needs
- **D.** Two: one that asks for the tool, and one that reads the result

**3.** Which decision belongs to the model rather than to your code? *Choose one.*

- **A.** Which tool to ask for, and with which inputs
- **B.** When the loop must stop at the latest
- **C.** What the conversation sent on the next call contains
- **D.** Whether a requested tool actually runs

**4.** Why can an agent built this way be made safe? *Choose one.*

- **A.** Tool calls are written in JSON, which cannot hold anything harmful
- **B.** The model checks each tool's permissions before it asks
- **C.** The API itself rejects any tool call that could cause real harm
- **D.** Every effect on the world passes through code you wrote and can test

**5.** What is an endpoint, in this chapter's sense? *Choose one.*

- **A.** The last step of the loop, where the final answer is shown to the person
- **B.** The connector's full list of tools, as MCP returns it when the loop starts
- **C.** A limit on how many requests one key may make
- **D.** One web address of an API that takes a request and returns a response

**6.** Step 3 of the loop checks why the model stopped. What happens if it did not ask for a tool? *Choose one.*

- **A.** The loop runs every tool once, in case one was needed
- **B.** The loop ends, and the model's text is the answer
- **C.** The loop calls the model again to make sure it is finished
- **D.** The loop waits for the person to type a new question

**7.** In the loop, your code runs a tool with the inputs the model asked for. Where do those inputs come from? *Choose one.*

- **A.** From the person's question, copied word for word by the loop
- **B.** From the tool call the model sent, inside the response's content
- **C.** From the connector, which sends the inputs to the loop before the call
- **D.** From the tool's description, which fills in default values

**8.** A tool call asks to pay a vendor, and your code has no such tool. What happens? *Choose one.*

- **A.** The connector pays, because the model named it
- **B.** The model runs the payment itself, because it asked
- **C.** The API pays the vendor directly, since the model asked
- **D.** Nothing is paid: your code decides what runs, and it has no such tool

**9.** A tool always answers "try again". What stops the loop? *Choose one.*

- **A.** The connector, which blocks a tool after five calls
- **B.** The API, which rejects repeated identical calls
- **C.** The turn limit, checked before each model call
- **D.** The model, which notices the answers never change

**10.** Name the three stops your loop adds to the model's own. *Choose one.*

- **A.** A stop-reason check, a schema check and a cache check
- **B.** A turn limit, a cost cap and a time limit
- **C.** A daily limit, a monthly limit and a key limit
- **D.** A token limit, a tool limit and a retry limit

**11.** The cost cap is 10 cents and a run ends at 11 cents. Why? *Choose one.*

- **A.** The model chose to go over the cap
- **B.** The cap is checked before each call, so the call under way finished
- **C.** The cap is only a warning, never a stop
- **D.** The cap is checked only at the end of the run

**12.** Why does the lab's script refuse to run while the prices are all zero? *Choose one.*

- **A.** Because zero prices mean the key is invalid
- **B.** A cost cap on tokens priced at zero would never stop anything
- **C.** Because the API needs the prices in each request
- **D.** So that the open model cannot run

**13.** How is the cost of a run worked out? *Choose one.*

- **A.** From the length of the final answer
- **B.** From a bill that the API sends back to your code at the end of each call
- **C.** From each response's token counts and the model's published prices
- **D.** From the number of tool calls only

**14.** Why is a turn limit also a safety control? *Choose one.*

- **A.** It checks every answer for wrong facts before the loop ends
- **B.** It keeps the connector's token secret
- **C.** It stops the model from reading any untrusted text in tool results
- **D.** It holds even when a fooled model keeps asking for tools

**15.** When does the loop check its three limits? *Choose one.*

- **A.** Before every tool call
- **B.** Before every model call
- **C.** After the final answer only
- **D.** Only when a tool fails

**16.** The lab's beforeTurn(turn) returns turn_limit when turn is greater than maxTurns. With maxTurns set to 6, how many model calls can a run make? *Choose one.*

- **A.** Six: the check before a seventh call stops it
- **B.** Seven, because the limit is checked after each call
- **C.** As many as the model wants, because the model decides
- **D.** Five, because the check stops the run at the sixth

**17.** Brightline's AI app connects to three servers: the AP connector, a calendar server and a CRM server. Which part of the app talks to the AP connector? *Choose one.*

- **A.** The client for the AP connector, one of three clients in the app
- **B.** The calendar server, which passes calls on to the other two
- **C.** The host, which keeps one shared client for all three servers
- **D.** The model, which sends each tool call straight to the matching server

**18.** Ana's AI app has Brightline's connector. Which part decides what the model sees and which tool calls may run? *Choose one.*

- **A.** The model, since it picks which tool to call
- **B.** The connector, since it offers the tools
- **C.** The host, the AI app that Ana uses
- **D.** The MCP specification, which lists each allowed call

**19.** How do the messages between Ana's app and Brightline's connector travel? *Choose one.*

- **A.** Over one long conversation that the server keeps and remembers
- **B.** To a different address for each of the four tools
- **C.** As files the app drops into a folder the server watches
- **D.** As short JSON messages sent to one address ending in /mcp

**20.** Every message Ana's app sends names one thing, so the server can tell whether it can answer. What is it? *Choose one.*

- **A.** The model that picked the tool for this call
- **B.** The revision of the specification the message uses
- **C.** The number of the message in a running conversation
- **D.** The name of the person who typed the question

**21.** Brightline adds a fifth tool to its connector. Ana's app already uses the connector. Does the app need a new client? *Choose one.*

- **A.** No. One server with five tools still has one client
- **B.** Yes. Each tool needs its own address ending in /mcp
- **C.** No. The model calls the new tool directly, with no client
- **D.** Yes. Each tool needs its own client in the app

**22.** Ana asks a question. What has her app done with the connector before the model picks a tool? *Choose one.*

- **A.** Sent Ana's question to the connector to answer
- **B.** Asked the model which servers it should connect to for this question
- **C.** Read the connector's code to learn its tools
- **D.** Asked the connector what it can do, and got a list of tools

**23.** Ana's app sends a message in a revision that Brightline's connector does not speak. What happens? *Choose one.*

- **A.** The connector asks the model which revision to use
- **B.** The connector answers anyway, in its own newest revision of the protocol
- **C.** The connector answers with the revisions it does support
- **D.** The app switches the connector to that revision itself

**24.** Finance switches to a different AI app that also speaks MCP. What must Brightline change in its connector? *Choose one.*

- **A.** New tool descriptions, written for the new app's own model to read
- **B.** Nothing. Any app that speaks MCP can use the same server
- **C.** A new address, since each app needs its own one
- **D.** A second copy of the server, built for the new app
