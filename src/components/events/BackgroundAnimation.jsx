import React from 'react'

export default function BackgroundAnimation() {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden bg-[#050505]">
            {/* Top-left glow */}
            <div className="absolute -top-40 -left-40 h-125 w-125 rounded-full bg-[#DC143C]/30 blur-[150px]" />

            {/* Right crimson glow */}
            <div className="absolute top-[20%] -right-60 h-150 w-150 rounded-full bg-[#DC143C]/25 blur-[160px]" />

            {/* Bottom glow */}
            <div className="absolute -bottom-60 left-[40%] h-125 w-175 rounded-full bg-[#DC143C]/20 blur-[170px]" />

            {/* Subtle gradient shapes */}
            <div className="absolute top-[35%] -right-20 h-64 w-150 rotate-[-18deg] rounded-[100px] border border-[#DC143C]/30 bg-linear-to-r from-[#DC143C]/20 via-[#DC143C]/5 to-transparent blur-[2px]" />

            <div className="absolute bottom-[-10%] right-[10%] h-72 w-72 rounded-full bg-[#DC143C]/20 blur-[130px]" />
        </div>
    )
}
