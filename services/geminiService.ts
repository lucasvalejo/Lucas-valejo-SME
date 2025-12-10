import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProjectDescription = async (projectName: string, targetAudience: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Atue como um especialista em gestão educacional. Escreva uma descrição concisa, profissional e estratégica (máximo de 3 parágrafos) para um projeto educacional com o título: "${projectName}" focado no público-alvo: "${targetAudience}". Inclua objetivos pedagógicos potenciais.`,
    });
    return response.text || "Não foi possível gerar a descrição.";
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    return "Erro ao gerar sugestão. Verifique a chave de API.";
  }
};

export const analyzeVacancyData = async (dataSummary: string): Promise<string> => {
   try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analise os seguintes dados de vagas escolares e sugira 3 ações curtas para otimização de matrícula: ${dataSummary}`,
    });
    return response.text || "";
   } catch (error) {
     return "Análise indisponível no momento.";
   }
};

export const querySystemData = async (query: string, systemContext: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Você é um assistente de IA dentro de um sistema escolar. 
      Use APENAS os dados JSON fornecidos abaixo para responder à pergunta do usuário.
      Se a resposta não estiver nos dados, diga que não encontrou a informação.
      
      DADOS DO SISTEMA:
      ${systemContext}
      
      PERGUNTA DO USUÁRIO:
      ${query}
      
      Responda de forma curta, direta e amigável.`,
    });
    return response.text || "Não consegui processar a resposta.";
  } catch (error) {
    return "Erro ao processar consulta de IA.";
  }
};