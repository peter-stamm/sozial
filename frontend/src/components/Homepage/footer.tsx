
type ResourceProps = {
    heading: string,
    content: {
        label: string,
        link: string,
    }[],
}

function ResourceTab(params: ResourceProps) {
    return (
        <div>
            <h3 className="font-display text-2xl mb-2 text-white">{params.heading}</h3>
            <div className="indent-2 font-sans text-white/80">
                {params.content.map((item) => (
                    <div key={item.label} className="mb-1">
                        <a  href={item.link}>{item.label}</a>
                    </div>
                ))}
            </div>
            
        </div>
    )
}

function Footer() {
    return (
    <div className="w-full bg-amber-brand">
        <div className="max-w-5xl mx-auto py-4">
            <div className="flex items-start justify-between gap-5">
            <ResourceTab heading={"Connectors"} content={
                [
                    {label: "YouTube", link: "/"},
                    {label: "Instagram", link: "/"},
                    {label: "Tiktok", link: "/"},
                    {label: "Facebook", link: "/"},
                    {label: "LinkedIn", link: "/"},
                ]
            } />

            <ResourceTab heading={"For Developers"} content={
                [
                    {label: "Social Posting API", link: "/"},
                    {label: "Research API", link: "/"},
                    {label: "Analytics API", link: "/"},
                    {label: "Scheduling API", link: "/"},
                ]
            } />

            <ResourceTab heading={"For Agents"} content={
                [
                    {label: "Claude Code", link: "/"},
                    {label: "Codex", link: "/"},
                    {label: "Hermes", link: "/"},
                    {label: "Openclaw", link: "/"},
                ]
            } />

            <ResourceTab heading={"Resources"} content={
                [
                    {label: "Docs", link: "/"},
                    {label: "Roadmap", link: "/"},
                    {label: "MCP Server", link: "/"},
                ]
            } />
            </div>
            
        </div>
        <hr className="w-full max-w-6xl bg-black h-px my-5 mx-auto"></hr>
            <div className="flex gap-10 items-start justify-center pb-5">
                <div><a href="/">Terms of Use</a></div>
                <div><a href="/">Privacy Policy</a></div>
            </div>
    </div>
    );
}

export { Footer }