


function Navbar() {
    return (
        <div className="h-10 fixed bg-none z-20 w-full">
            <div className="flex w-3/4 px-2 items-center justify-between mx-auto py-4 font-display">
                <div className="w-1/4 text-left">Sozial</div>
                <div className="w-1/2 flex justify-center gap-5 text-center">
                    <div>Products</div>
                    <div>Platforms</div>
                    <div>Docs</div>
                </div>
                <div className="w-1/4 text-right">Sign up/Login</div>
            </div>
        </div>
    )
}

export { Navbar }