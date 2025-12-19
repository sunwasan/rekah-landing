"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheckIcon, ClipboardDocumentIcon } from "../components/Icons";

export default function GetStartPage() {
  const [copied, setCopied] = useState(false);
  const lineId = "@914kurej";

  const handleCopy = () => {
    navigator.clipboard.writeText(lineId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-white flex flex-col items-center py-12 px-6">
      
      {/* Navigation */}
      <nav className="w-full max-w-4xl flex justify-between items-center mb-12">
        <Link href="/" className="text-gray-500 hover:text-gray-900 font-medium">
          ← กลับหน้าหลัก
        </Link>
      </nav>

      <div className="max-w-3xl w-full flex flex-col items-center">
        
        {/* QR Code Section */}
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 mb-10 flex flex-col items-center">
             <div className="relative w-48 h-48 md:w-64 md:h-64 mb-4">
                 <Image 
                    src="/images/qr-code.png" 
                    alt="Add Friend QR Code" 
                    fill 
                    className="object-contain"
                 />
             </div>
             <p className="text-center font-bold text-xl text-gray-800 mb-1">เพิ่มเพื่อนเพื่อเริ่มใช้งาน</p>
             <p className="text-gray-500 text-sm mb-4">สแกนด้วยแอป LINE ได้เลยครับ</p>
             
             {/* LINE ID Copy Section */}
             <div 
                onClick={handleCopy}
                className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors border border-gray-200 group relative"
             >
                <span className="font-semibold text-gray-700 text-lg">{lineId}</span>
                <span className="text-gray-400 group-hover:text-blue-600 transition-colors">
                    {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <ClipboardDocumentIcon className="w-5 h-5" />}
                </span>
                
                {copied && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-md whitespace-nowrap">
                        คัดลอกแล้ว!
                    </div>
                )}
             </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-6 leading-tight">
          คู่มือการใช้งาน <span className="text-blue-600">Koohoo</span>
        </h1>
        <p className="text-center text-lg md:text-xl text-gray-600 mb-16 max-w-2xl">
          ใช้ง่าย ช่วยให้ชีวิตคุณสะดวกขึ้น ไม่ต้องเก่งไอทีก็ใช้ได้สบายๆ
        </p>


        {/* Feature List - Simple & Non-tech */}
        <div className="w-full space-y-12">
            
            {/* Feature 1 */}
            <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold shrink-0">
                    1
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">คุยกับน้องเรขา (REKHA)</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        พิมพ์คุยได้เหมือนเพื่อนเลยครับ จะถามข้อมูล ให้ช่วยร่างข้อความ หรือปรึกษาเรื่องต่างๆ ก็ทำได้ทันที
                    </p>
                </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl font-bold shrink-0">
                    2
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">สั่งงานง่ายๆ หายห่วง</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        แค่บอกสิ่งที่จะทำ เช่น "เตือนซื้อของเข้าบ้านพรุ่งนี้" หรือ "นัดหมอฟันพุธหน้า" เดี๋ยวเรขาช่วยจำและเตือนให้เองครับ
                    </p>
                </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col md:flex-row gap-6 items-center">
                 <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xl font-bold shrink-0">
                    3
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">เก็บข้อมูลปลอดภัย</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                       โน้ตและรูปภาพสำคัญๆ เราเก็บไว้ให้อย่างดี หาเมื่อไหร่ก็เจอ แค่ถามเรขาครับ
                    </p>
                </div>
            </div>

        </div>

        <div className="mt-20 p-8 bg-blue-50 rounded-2xl w-full text-center">
             <h3 className="text-xl font-bold text-blue-900 mb-2">ต้องการความช่วยเหลือ?</h3>
             <p className="text-blue-700">พิมพ์คำว่า "ช่วยเหลือ" หรือ "Help" ในแชท เรขาพร้อมดูแลครับ</p>
        </div>

      </div>
    </main>
  );
}
