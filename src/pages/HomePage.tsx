const HomePage = () => {
    const links = [
        {path: '/', label: "Home Page"},
        {path: '/timer', label: "Timer Example"},
        {path: '/name-changer', label: "Name Changer Example"}
    ]

    return(
        <>
            <h1 className="text-center my-12 text-3xl">Home Page</h1>

            <div className="flex flex-col items-start max-w-sm mx-auto gap-4">
                {links.map((link) => (
                    <a
                        key={link.label}
                        className="w-full text-left px-4 bg-cf-dark-gray hover:bg-cf-dark-redtext-white rounded"
                        href="/">
                        {link.label}
                    </a>
                ))}
            </div>
        </>
    )
}

export default HomePage;