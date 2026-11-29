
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
            <h3>{params.heading}</h3>
            <div>
                {params.content.map((item) => (
                    <div key={item.label}>
                        <a  href={item.link}>{item.label}</a>
                    </div>
                ))}
            </div>
            
        </div>
    )
}

function Footer() {
    return (
    <div className="w-full h-[20vh]">
        <div className="max-w-5xl mx-auto">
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
                    {label: "Privacy Policy", link: "/"},
                    {label: "Terms of Use", link: "/"},
                ]
            } />
            </div>
        </div>
    </div>
    );
}

export { Footer }