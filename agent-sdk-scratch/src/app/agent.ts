import { HARNESS_PROMPT } from "./config.js";

export class AgentBuilder { 
    public instructions : string | undefined 
    public toolList : ITool [] 
     constructor (){
        this.toolList = []
     }

     public setInstruction (instructions: string ){
        this.instructions  = instructions; 
        return this;
        }

        public Tool (t: ITool){
            this.toolList.push(t)
            return this
        }

        public build (){
         return new Agent(this)   
        }
     }


export interface Imessage { 
    role : "user" | "assistant" | "developer",
     content : string 
}

export interface ITool { 
    name : string , 
    description : string ,
    doc : string
    execute : (input : string )=> Promise<void>
}

export class Agent { 

    private instructions: string  
    private messages: Imessage []
    private toolMap : Map<string, ITool>  
     


        constructor(builder: AgentBuilder){
            this.toolMap = new Map<string , ITool>() 
            
            for (const t of builder.toolList){
                this.toolMap.set(t.name , t)
                
            }

            this.instructions = `
              ${HARNESS_PROMPT  } \n\n
              
              SystemPrompt : 
              ${builder.instructions}

              Tools : 
              ${builder.Tool}


              `; 
            this.messages = [ ]
        }
    static builder(){
        return new AgentBuilder()

    }
        public async run (query : string ){
            console.log("this is  a function to run agent", query)
        }

}