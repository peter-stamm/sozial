


function Navbar() {
    return (
        <div className="h-10 fixed bg-none z-20">
            <div className="flex w-3/4 p-2 items-center justify-between mx-auto">
                <div>Sozial</div>
                <div className="flex gap-2">
                    <div>Products</div>
                    <div>Platforms</div>
                    <div>Docs</div>
                </div>
                <div>Sign up/Login</div>
            </div>
        </div>
    )
}

export { Navbar }