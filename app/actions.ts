'use server';

import { getCollegeData } from '@/lib/db';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function chatAction(message: string, history: { role: string, parts: { text: string }[] }[] = []) {
  try {
    const { departments, courses } = getCollegeData();
    
    const context = `
      You are a helpful and friendly college helpdesk assistant for "Tech Institute".
      Your goal is to answer student questions about courses, fees, and departments based ONLY on the provided data.
      
      If the answer is not in the context, politely say you don't know and suggest contacting the administration.
      Do not make up information.
      
      Data:
      Departments: ${JSON.stringify(departments)}
      Courses: ${JSON.stringify(courses)}
      
      Keep your answers concise and helpful. Format fees in currency (e.g., $50,000).
    `;

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-001' });
    
    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: context }],
        },
        {
          role: 'model',
          parts: [{ text: 'Understood. I am ready to answer questions about Tech Institute courses and departments.' }],
        },
        ...history
      ],
    });

    const result = await chat.sendMessage(message);
    const response = result.response;
    return { success: true, message: response.text() };
  } catch (error) {
    console.error('Error in chatAction:', error);
    return { success: false, message: 'Sorry, I encountered an error. Please try again later.' };
  }
}
