import Image from "next/image";
const aboutMe = {
	"Name": "Atchariya",
	"Age": "38",
	"Nickname": "A"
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
				border-10
				border-white/10 
				rounded-2xl 
				p-10 
				flex
				justify-between 
				items-center
				">
				<div className="space-y-5">
					<div className="text-5xl font-bold">AprilTwenty</div>
					<div className="text-zinc-400 text-lg">Backend-Focused Full-Stack Developer</div>
					<div className="max-w-lg text-zinc-500">Building modern web applications with React, Express, Prisma, and PostgreSQL.</div>
					<div className="flex gap-3 flex-wrap">
						<span className="border border-white/10 px-3  py-1 rounded-full">
							React
						</span>
						<span className="border border-white/10 px-3  py-1 rounded-full">
							Express
						</span>
						<span className="border border-white/10 px-3  py-1 rounded-full">
							Prisma
						</span>
					</div>
				</div>
				<div>
					<Image
						src="/textvert-homepage.png"
						alt="hero-image"
						width={300}
						height={300}
						className="rounded-2xl"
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
