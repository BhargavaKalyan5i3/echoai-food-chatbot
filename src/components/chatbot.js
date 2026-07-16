import React from 'react'
import { useState,useEffect,useCallback } from 'react'
export default function Chatbot(){
    return(
        <>
        <h1>Chatbot</h1>
        <div>
            <input type="text" placeholder="Enter your message" />
            <button>Send</button>
        </div>
        </>
    )
}
