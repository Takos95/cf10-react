interface CardProps {
    title: string
    description?: string
    children: React.ReactNode
}

const Card = ({title,description, children}: CardProps) => {
    return (
        <>
            <div className="mx-auto mt-12 max-w-md rounded-lg border border-black bg-white p-6 mt-20">
                <h2 className="text-center mb-2 text-lg font-bold text-black">{title}</h2>
                <div className="text-red">{children}</div>
                <p>{description}</p>
            </div>
        </>
    )
}

export default Card;