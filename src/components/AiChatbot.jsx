import React from 'react';
import { useInView } from 'react-intersection-observer';

const AiChatbot = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true, // Keep it loaded once user scrolls near it to maintain chat history
  });

  return (
    <section
      ref={ref}
      id="ai-chatbot"
      className="min-h-screen h-[90vh] w-full bg-black text-white flex flex-col items-center justify-center px-4"
    >
      {/* Header */}
      <div className="text-center mb-8 ">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Know about <span className="text-white">Rutvik</span> from{' '}
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-transparent bg-clip-text">
            Jenny
          </span>
        </h1>
        <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
          Rutvik's personal AI assistant Jenny is here to answer questions about his skills,
          experience, and more — ask away!
        </p>
      </div>

      {/* Chatbot Card */}
      <div className="w-full max-w-4xl rounded-2xl p-[2px] bg-gradient-to-br from-purple-500 via-blue-600 to-black shadow-2xl">
        <div className="bg-[#0f0f0f] rounded-2xl h-[60vh] overflow-hidden flex items-center justify-center">
          {inView ? (
            <iframe
              src="https://www.chatbase.co/chatbot-iframe/PYvkSbAAbPD0kvS25k2Ib"
              className="w-full h-full rounded-2xl"
              frameBorder="0"
              title="Rutvik AI Chatbot"
              allow="microphone; autoplay"
            />
          ) : (
            <div className="flex flex-col items-center gap-4 text-gray-500">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500"></div>
              <p>Initializing AI Assistant...</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AiChatbot;