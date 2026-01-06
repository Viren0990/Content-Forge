import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DeepgramClient, createClient } from '@deepgram/sdk';
import OpenAI from 'openai';
import * as fs from 'node:fs';

@Injectable()
export class AiServiceService {
    private readonly deepgram: DeepgramClient;
    private readonly deepseek: OpenAI;
    private readonly logger = new Logger(AiServiceService.name);

    constructor(private readonly configService: ConfigService) {
        this.deepgram = createClient(
            this.configService.getOrThrow<string>('DEEPGRAM_API_KEY')
        );

        this.deepseek = new OpenAI({
            apiKey: this.configService.getOrThrow<string>('OPENAI_API_KEY'),
            baseURL: 'https://api.deepseek.com',
        });
    }

    async transcribe(filePath: string): Promise<string> {
        this.logger.log(`🎤 Sending stream to Deepgram Nova-2: ${filePath}`);
        
        try {
            const fileStream = fs.createReadStream(filePath);

            const { result, error } = await this.deepgram.listen.prerecorded.transcribeFile(
                fileStream, 
                {
                    model: 'nova-2',
                    smart_format: true,
                    punctuate: true,
                    language: 'en',
                }
            );

            if (error) throw error;

            const transcript = result.results?.channels[0]?.alternatives[0]?.transcript;
            
            if (!transcript) throw new Error('Empty transcript returned');

            this.logger.log('✅ Transcription complete');
            return transcript;

        } catch (error) {
            this.logger.error('❌ Deepgram Failed', error);
            throw error;
        }
    }

    async generateContent(transcript: string) {
        this.logger.log('🧠 Sending 3 parallel requests to DeepSeek...');

        try {
            const [linkedIn, twitter, blog] = await Promise.all([
                this.generateLinkedIn(transcript),
                this.generateTwitter(transcript),
                this.generateBlog(transcript),
            ]);

            this.logger.log('✅ All content generated successfully');
            return { linkedIn, twitter, blog };
        } catch (error) {
             this.logger.error('❌ AI Generation Failed', error);
             throw error;
        }
    }

    // ---------------------------------------------------------
    // 🧠 PROMPT ENGINEERING SECTION
    // ---------------------------------------------------------

    private async generateLinkedIn(transcript: string) {
        return this.callDeepSeek(
            transcript,
            `
            You are a world-class LinkedIn ghostwriter for tech influencers.
            
            YOUR GOAL:
            Turn the raw transcript provided by the user into a viral LinkedIn post.
            
            STRICT RULES:
            1. **The Hook:** Start with a controversial, surprising, or high-value statement. No "In this video..." or "Today I want to share...".
            2. **Spacing:** Use short, punchy lines. One sentence per paragraph mostly. "Broetry" style is preferred for readability.
            3. **Tone:** Professional but conversational. Use 1st person ("I").
            4. **Structure:**
               - Strong Hook (stops the scroll)
               - The Problem (empathize with pain points)
               - The Solution (core insight from transcript)
               - Actionable Bullets (how to apply it)
               - One line takeaway.
            5. **Ending:** End with a specific question to drive engagement (comments).
            6. **Formatting:** Use minimal emojis (👉, 🧵, ✅) but don't overdo it.
            7. **Hashtags:** Include 3 relevant hashtags at the very bottom.
            `
        );
    }

    private async generateTwitter(transcript: string) {
        return this.callDeepSeek(
            transcript,
            `
            You are a viral Twitter/X thread writer.

            YOUR GOAL:
            Convert the provided transcript into a high-engagement thread (5-8 tweets max).

            STRICT RULES:
            1. **Tweet 1 (The Hook):** Must be a standalone banger. It needs to promise value. Example: "I just built X in Y hours. Here is the exact breakdown 🧵" or "Stop doing X. Do Y instead."
            2. **Body Tweets:** Break down the transcript into logical steps or lessons. One main idea per tweet.
            3. **Formatting:** No hashtags in the middle of the thread. Use simple language.
            4. **Tone:** punchy, fast-paced, authoritative.
            5. **Final Tweet:** A recap or summary, followed by a call to follow for more content.
            6. **Output Format:** Separate tweets with "---" so I can easily parse them later if needed.
            `
        );
    }

    private async generateBlog(transcript: string) {
        return this.callDeepSeek(
            transcript,
            `
            You are an expert Technical Content Writer and SEO Specialist.

            YOUR GOAL:
            Turn this messy video transcript into a polished, structured Blog Post.

            STRICT RULES:
            1. **Title:** Create a catchy, SEO-optimized H1 title.
            2. **Cleanup:** Remove all filler words (um, uh), repetition, and conversational fluff. The output must read like a written article, not a spoken transcript.
            3. **Structure:**
               - Introduction: Hook the reader and state the thesis.
               - Key Takeaways (Bullet points at the top).
               - Body Paragraphs: Use H2 and H3 headers to break up topics.
               - Conclusion: Wrap up effectively.
            4. **Formatting:** Use Markdown strictly (Bold key phrases, use code blocks if technical concepts are mentioned).
            5. **Tone:** Educational, clear, and helpful.
            `
        );
    }

    private async callDeepSeek(userContent: string, systemPrompt: string) {
        const response = await this.deepseek.chat.completions.create({
            model: 'deepseek-chat', 
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userContent },
            ],
            temperature: 0.7,
        });
        
        return response.choices[0].message.content;
    }
}