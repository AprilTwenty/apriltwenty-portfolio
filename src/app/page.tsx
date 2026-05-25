import Image from "next/image";
const aboutMe = {
  Name: "Atchariya Tongyoo",
  Focus: "Backend Development",
  Learning: "System Design & Scalable APIs",
  Location: "Thailand",
  CurrentStack: "React + Express + Prisma",
}
const skillDatabase = [
	"React",
	"Exress",
	"Prisma",
	"PostgreSQL"
]

export default function Home() {
	return (
    	<div className="min-h-screen px-[10%] py-[5%] space-y-5 relative overflow-hidden">
			<div className="
				relative
				overflow-hidden
				border border-white/10
				bg-[rgba(255,255,255,0.03)]
				rounded-2xl
				p-10
				flex
				justify-between
				items-center
				">
				<div className="max-w-xl space-y-5 bg-emerald-400/10 p-10 rounded-2xl shadow-2xl shadow-black/40">
					<div className="text-5xl font-bold">AprilTwenty</div>
					<div className="text-zinc-400 text-lg">Backend-Focused Full-Stack Developer</div>
					<div className="max-w-lg text-zinc-500">Building modern web applications with React, Express, Prisma, and PostgreSQL.</div>
					<div className="flex gap-3 flex-wrap">
						<span className="border border-white/10 px-3  py-1 rounded-full">
							React
						</span>
						<span className="border border-white/10 px-3  py-1 rounded-full">
							Next.js
						</span>
						<span className="bg-emerald-500/10 border border-emerald-500/20 px-3  py-1 rounded-full">
							Express
						</span>
						<span className="border border-white/10 px-3  py-1 rounded-full">
							Prisma
						</span>
						<span className="border border-white/10 px-3  py-1 rounded-full">
							PostgreSQL
						</span>

					</div>
				</div>
				<div className="relative w-[420px] h-[320px]">

					{/* Main Image */}
					<Image
						src="/main-hero.png"
						alt="main-project"
						width={320}
						height={320}
						className="
							absolute
							top-10
							right-0
							rounded-2xl
							shadow-2xl
							shadow-black/50
							rotate-2
							border border-white/10
							z-20
						"
					/>

					{/* Code Screenshot */}
					<Image
						src="/hero1.png"
						alt="code-screen"
						width={220}
						height={220}
						className="
							absolute
							bottom-0
							left-0
							rounded-xl
							shadow-xl
							shadow-black/40
							-rotate-6
							border border-white/10
							opacity-90
							z-10
						"
					/>

					{/* Small Floating UI */}
					<Image
						src="/hero2.png"
						alt="detail-ui"
						width={140}
						height={140}
						className="
							absolute
							top-0
							left-20
							rounded-xl
							shadow-lg
							shadow-black/30
							rotate-6
							border border-white/10
							opacity-80
							z-30
						"
					/>

				</div>
				<div className="
					absolute
					top-0
					right-0
					w-72
					h-72
					bg-emerald-500/20
					blur-3xl
					rounded-full
				"/>
				
			</div>
			<div className="w-2xl border-10 border-white/10 rounded-2xl p-10 flex gap-10">
				<div className="flex flex-1 flex-col gap-3 border-4 border-amber-700 rounded-2xl items-center">
					{
						Object.entries(aboutMe).map(([key, value]) => (
							<div
								key={key}
								className="w-[80%] flex justify-between gap-5 p-5 ju"
							>
								<span>{key}</span>
								<span>{value}</span>
							</div>
						))
					}
				</div>
				<div className="border-2 border-b-white rounded-2xl flex flex-col gap-1">
					{
						skillDatabase.map((skill) => (
							<span
								key={skill}
								className="p-3"
							>
								{skill}
							</span>
						))
					}
				</div>
			</div>
			<div className="project">
				text-vert
			</div>
			<div className="contact">
				email: atchariya.nna@gmail.com
			</div>
    	</div>
  	);
}
