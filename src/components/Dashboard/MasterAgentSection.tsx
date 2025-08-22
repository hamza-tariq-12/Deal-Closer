/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState, useRef } from "react";
import Logo from "@/assests/masterlogo.svg";
import Image from "next/image";
import Checks from "@/assests/checks.svg";
import Input from "@/common/Input";
import Send from "@/assests/send.svg";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

import {
  appendUserMessage,
  sendMessageToBot,
} from "@/lib/features/masterAgentBot/masterAgentBotSlice";

const MasterAgentSection = () => {
  const [input, setInput] = useState<string>("");
  const dispatch = useAppDispatch();
  const { messages, loading } = useAppSelector(
    (state) => state.masterAgentBot
  );
  // State to hold user ID
  const [id, setId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll to last message on update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  // Get user ID from localStorage
  useEffect(() => {
    const userID = localStorage.getItem("userID");
    setId(userID);
  }, []);

  const handleSendMessage = async () => {
    const question = input.trim();
    if (!question) return;

    dispatch(appendUserMessage(question));
    if (id) {
      dispatch(sendMessageToBot({ question, user_id: id }));
    }
    setInput("");
  };

  const handleKeyPress = (e: any) => {
    if (e.key === "Enter") handleSendMessage();
  };

  return (
    <div className='xl:w-[770px] w-full h-[720px] rounded-[16px] bg-[#FDFDFE] shadow-[0px_2px_48px_5px_rgba(84,114,255,0.18)] text-black flex flex-col'>
      {/* Header */}
      <div className='flex xl:w-[770px] w-full h-[84px] gap-[12px] p-[24px] bg-gradient-to-r from-[#5472FF] to-[#324499] rounded-tl-lg rounded-tr-lg'>
        <Logo />
        <h1 className='text-white font-bold font-lg'>Master Agent</h1>
      </div>

      {/* Scrollable Messages */}
      <div className='flex-1 overflow-y-auto px-4 pt-4 space-y-4'>
        {messages.length > 0 ? (
          <>
            {messages.map((msg, index) => (
              <div key={index} className='flex flex-col space-y-1'>
                {msg.sender === "sender" ? (
                  <div className='flex items-start justify-end gap-2'>
                    <div className='flex flex-col items-end'>
                      <div className='bg-gray-100 rounded-tl-lg rounded-bl-lg rounded-br-lg rounded-tr-none p-3 inline-block'>
                        <p className='text-sm'>{msg.text}</p>
                      </div>
                      <div className='text-xs text-gray-500 flex items-center justify-end gap-2'>
                        <Checks />
                        <span className='text-xs text-gray-500'>{msg.timestamp}</span>
                      </div>
                    
                    </div>
                    <div className='h-8 w-8'>
                      <Image
                        src='/user1.png'
                        alt='profile picture'
                        width={48}
                        height={48}
                        className='rounded-full'
                      />
                    </div>
                  </div>
                ) : (
                  <div className='flex items-start gap-2'>
                    <div className='h-8 w-8'>
                      <Image
                        src='/user2.png'
                        alt='profile picture'
                        width={48}
                        height={48}
                        className='rounded-full'
                      />
                    </div>
                    <div className='space-y-2 max-w-[80%]'>
                      <div className='bg-gradient-to-r from-[#5472FF] to-[#324499] text-white rounded-tl-none rounded-tr-lg rounded-br-lg rounded-bl-lg p-3'>
                        {msg.text.split("\n").map((line, idx) => (
                          <p key={idx} className='text-sm'>
                            {line}
                          </p>
                        ))}
                      </div>
                      <div className='text-xs text-gray-500 flex items-center justify-start gap-2'>
                        <Checks />
                        <span className='text-xs text-gray-500'>{msg.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  
                )}
              </div>
            ))}

            {/* 👇 Scroll anchor */}
            <div ref={messagesEndRef} />

            {/* Answering animation inside scrollable area */}
            {loading && (
              <div className='flex items-start gap-2 p-2'>
                <div className='h-8 w-8'>
                  <Image
                    src='/user2.png'
                    alt='profile picture'
                    width={48}
                    height={48}
                    className='rounded-full'
                  />
                </div>
                <div className='space-y-2 max-w-[80%]'>
                  <div className='bg-[#5472FF] rounded-tl-none rounded-tr-lg rounded-br-lg rounded-bl-lg px-4 py-2 inline-flex items-center gap-1 w-fit'>
                    <div className='h-2 w-2 bg-white rounded-full animate-bounce [animation-delay:.1s]' />
                    <div className='h-2 w-2 bg-white rounded-full animate-bounce [animation-delay:.2s]' />
                    <div className='h-2 w-2 bg-white rounded-full animate-bounce [animation-delay:.3s]' />
                  </div>

                </div>
              </div>
            )}
          </>
        ) : (
          <div className='flex justify-center items-center h-full'>
            <Image
              src='/emptyChat.png'
              alt='emptyChat'
              width={0}
              height={0}
              sizes='auto'
              style={{ width: "200px", height: "180px" }}
            />
          </div>
        )}
      </div>

      {/* Input fixed at bottom */}
      <div className='px-4 pb-4'>
        <Input
          icon={<Send />}
          placeholder='Ask Question…'
          onChange={(e) => setInput(e.target.value)}
          value={input}
          onKeyDown={handleKeyPress}
          onClick={handleSendMessage}
          rounded='50px'
          height='h-[48px]'
          width='min-w-[220px] md:min-w-[260px] lg:min-w-[300px]'
          className='px-4'
        />
      </div>
    </div>
  );
};

export default MasterAgentSection;
