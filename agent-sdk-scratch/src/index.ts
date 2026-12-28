import { Agent } from "./app/agent.js";

export async function init (query : string ){
    const agent:Agent = Agent.builder().setInstruction("Yo9u are an AI").build()
    agent.run(query)
}

init("tell me about chai")