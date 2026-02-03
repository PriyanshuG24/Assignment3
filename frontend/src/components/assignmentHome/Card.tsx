import { specialization } from "@/types/Assignment.type"

interface CardProps {
  items: specialization[];
}

const Card = ({ items }: CardProps) => {
  return (
    <>
      {items.map((item) => (
        <div
          key={item.id}
          className="relative p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl animate-text group border border-purple-300 rounded-xl "
        >
          <span className="absolute left-0 top-6 h-16 w-1 rounded-full bg-purple-gradient" />
          <h3 className="ml-4 mb-4 text-xl md:text-2xl font-semibold text-dark">
            {item.title}
          </h3>
          <p className="ml-4 text-md text-purple-dark leading-relaxed">
            {item.content}
          </p>
          <div className="ml-4 mt-6 inline-flex items-center text-sm font-medium text-purple-primary group-hover:text-purple-accent transition-colors">
            Learn more
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </div>
        </div>
      ))}
    </>
  )
}

export default Card
