export default function OgImage() {
    return (
        <div className={`w-300 h-157.5 flex flex-col justify-between bg-[#0C1122] p-8`}>
            <span className={`text-4xl text-[#2DD4BF] font-bold`}>JGP.</span>

            <div className={`flex flex-col gap-4`}>
                <div className={`flex flex-col text-[88px] font-bold leading-none tracking-tight`}>
                    <span className={`text-white`}>John Gilbert</span>
                    <span className={`text-[#2DD4BF]`}>Paul IV</span>
                </div>
                <span className={`text-4xl font-semibold text-white`}>Software Engineer</span>
                <span className={`text-[#94A3B8] text-2xl`}>Full-Stack Development · Backend Engineering · Systems Programming</span>
            </div>

            <div className={`flex flex-col gap-4`}>
                <div className={`w-full h-px bg-[#94A3B8]`} />

                <div className={`flex justify-between items-center`}>
                    <span className={`text-2xl text-[#94A3B8]`}>James Madison University · Class of 2026</span>
                    <span className={`text-2xl font-semibold text-[#2DD4BF]`}>jgp.dev</span>
                </div>
            </div>
        </div>
    )
}