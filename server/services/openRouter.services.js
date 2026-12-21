import axios from "axios"

export const askAi= async (messages, {jsonMode = true} = {})=>{
    if(!messages || !Array.isArray(messages) || messages.length===0){
        throw new Error("Messages array is empty.");
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
        throw new Error("OPENROUTER_API_KEY is not configured.");
    }

    let response;
    try {
        const requestBody={
            model: "openai/gpt-4o-mini",
            messages: messages
        };
        if(jsonMode){
            requestBody.response_format={type:"json_object"};
        }

        response=await axios.post("https://openrouter.ai/api/v1/chat/completions",requestBody,{
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
        });
    } catch (error) {
        const providerMessage=error.response?.data?.error?.message
            || error.response?.data?.message
            || error.message;
        console.error("OpenRouter Error:",error.response?.data || error.message);
        throw new Error(providerMessage || "OpenRouter request failed.");
    }

    const content= response?.data?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()){
        throw new Error("OpenRouter returned an empty response.");
    }

    return content;
}