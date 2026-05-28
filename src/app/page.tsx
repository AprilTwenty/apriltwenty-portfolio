import Image from "next/image";
const imageSrc = "/main-hero.png";// from db
const aboutMe = {
  Name: "Atchariya Tongyoo",
  Focus: "Backend Development",
  Learning: "System Design & Scalable APIs",
  Location: "Thailand",
  CurrentStack: "React + Express + Prisma",
}
const techStack = {
  Frontend: ["React", "Next.js", "TailwindCSS"],
  Backend: ["Node.js", "Express", "REST APIs", "JWT"],
  Database: ["PostgreSQL", "Prisma"],
  Tools: ["Git", "GitHub", "Vercel"]
};
const projects = [
	{
		title: "TextVert",
		description:
			"Full-stack web application for managing books, reviews, and categories with authentication system.",
		image: imageSrc,
		tech: [
			"Next.js",
			"React",
			"Express",
			"Prisma",
			"PostgreSQL",
			"JWT"
		],
		github: "https://github.com/AprilTwenty/book-collection.git",
		live: "https://book-collection-front-end.vercel.app/",
		featured: true,
	},
];

export default function Home() {
	return (
    	<div className="min-h-screen px-5 md:px-[10%] py-[5%] space-y-5 relative overflow-hidden">
			<div className="
				hidden md:block
				absolute
				top-[-100px]
				right-[-100px]
				w-72
				h-72
				bg-emerald-500/10
				blur-3xl
				rounded-full
				z-0
			"/>
			<div className="
				relative
				overflow-hidden
				border border-white/10
				bg-[rgba(255,255,255,0.03)]
				rounded-2xl
				p-10
				flex
				flex-col 
				lg:flex-row 
				gap-10
				">
				<div className="max-w-xl space-y-5 bg-emerald-400/10 p-10 rounded-2xl shadow-2xl shadow-black/40">
					<div className="text-4xl md:text-5xl font-bold"><span className="text-emerald-400">April</span>Twenty</div>
					<div className="text-zinc-400 text-lg">Backend-Focused <span className="text-emerald-400">Full-Stack Developer</span></div>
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
				<div className="relative w-full max-w-md h-80">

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
							bottom-2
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
							top-4
							left-12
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
			</div>
			<div className="w-auto border-4 border-white/10 rounded-2xl p-10 flex flex-col lg:flex-row gap-10">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
					{
						Object.entries(aboutMe).map(([key, value]) => (
							<div key={key} className="border-4 border-white/5 rounded-xl p-5 bg-white/10 backdrop-blur-sm hover:border-emerald-500/20 transition min-h-32">
								<div className="text-zinc-500 text-sm">
									{key}
								</div>

								<div className="text-lg">
									{value}	
								</div>
							</div>
						))
					}
				</div>
				<div className="flex-1 border border-white/10 rounded-2xl p-6 bg-white/10">
					<div className="mb-6">
						<div className="text-2xl font-semibold">
							Tech Stack
						</div>
						<div className="text-sm text-zinc-500">
							Technologies I currently use for building web applications
						</div>
					</div>
					<div className="space-y-6">
						{
							Object.entries(techStack).map(([category, skills]) => (
								<div key={category}>			
									<div className="text-sm text-emerald-400 font-medium mb-3">
										{category}
									</div>
									<div className="flex flex-wrap gap-3">
										{
											skills.map((skill) => (
												<div
													key={skill}
													className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-emerald-500/10 hover:border-emerald-500/20 transition "
												>
													{skill}
												</div>
											))
										}
									</div>

								</div>
							))
						}
					</div>
				</div>
			</div>
			<div className="space-y-6">
				<div>
					<h2 className="text-3xl font-bold">
						Projects
					</h2>

					<p className="text-zinc-500 mt-2">
						Some projects I built while learning full-stack development.
					</p>
				</div>

				<div className="grid md:grid-cols-2 gap-6">
					{projects.map((project) => (
						<div
							key={project.title}
							className="
								group
								overflow-hidden
								rounded-2xl
								border
								border-white/10
								bg-white/5
								hover:border-emerald-500/20
								transition
							"
						>

							{/* image */}
							<div className="overflow-hidden">
								<Image
									src={project.image}
									alt={project.title}
									width={800}
									height={400}
									className="
										w-full
										h-56
										object-cover
										group-hover:scale-105
										transition
										duration-500
									"
								/>
							</div>

							{/* content */}
							<div className="p-6 space-y-4">

								<div>
									<h3 className="text-2xl font-semibold">
										{project.title}
									</h3>

									<p className="text-zinc-500 mt-2">
										{project.description}
									</p>
								</div>

								{/* tech stack */}
								<div className="flex flex-wrap gap-2">
									{project.tech.map((tech) => (
										<span
											key={tech}
											className="
												px-3
												py-1
												rounded-lg
												bg-white/5
												border
												border-white/10
												text-sm
											"
										>
											{tech}
										</span>
									))}
								</div>

								{/* links */}
								<div className="flex gap-3 pt-2">

									<a
										href={project.github}
										target="_blank"
										rel="noopener noreferrer"
										className="
											px-4
											py-2
											rounded-xl
											bg-white/10
											hover:bg-white/20
											transition
										"
									>
										GitHub
									</a>

									<a
										href={project.live}
										target="_blank"
										rel="noopener noreferrer"
										className="
											px-4
											py-2
											rounded-xl
											bg-emerald-500/10
											border
											border-emerald-500/20
											hover:bg-emerald-500/20
											transition
										"
									>
										Live Demo
									</a>

								</div>
							</div>
						</div>
					))}
				</div>
			</div>
			<div className="
				border border-white/10
				bg-white/5
				rounded-2xl
				p-10
				space-y-6
			">
				<div>
					<h2 className="text-3xl font-bold">
						Contact
					</h2>

					<p className="text-zinc-500 mt-2">
						Feel free to reach out for collaboration or opportunities.
					</p>
				</div>

				<div className="flex flex-wrap gap-4">

					<a
						href="mailto:atchariya.nna@gmail.com"
						className="
							px-5
							py-3
							rounded-xl
							bg-emerald-500/10
							border
							border-emerald-500/20
							hover:bg-emerald-500/20
							transition
						"
					>
						Email Me
					</a>

					<a
						href="https://github.com/AprilTwenty"
						target="_blank"
						rel="noopener noreferrer"
						className="
							px-5
							py-3
							rounded-xl
							bg-white/10
							border
							border-white/10
							hover:bg-white/20
							transition
						"
					>
						GitHub
					</a>

				</div>
			</div>
			<div className="text-center text-zinc-600 text-sm py-5">
				© {new Date().getFullYear()} AprilTwenty. Built with Next.js & TailwindCSS.
			</div>
    	</div>
  	);
}
