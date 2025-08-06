interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  isHighlight?: boolean;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-burgundy-500 h-full"></div>
      
      {events.map((event, index) => {
        const isLeft = index % 2 === 0;
        const markerSize = event.isHighlight ? "w-6 h-6 bg-burgundy-500" : "w-4 h-4 bg-gold-500";
        const cardStyle = event.isHighlight
          ? "bg-burgundy-100 dark:bg-burgundy-900 border-2 border-burgundy-500"
          : "bg-gray-100 dark:bg-gray-700";

        return (
          <div key={index} className="relative mb-12 md:mb-16">
            <div className="flex flex-col md:flex-row items-center">
              {/* Content positioning based on left/right */}
              {isLeft ? (
                <>
                  {/* Left content */}
                  <div className="w-full md:w-5/12 md:text-right md:pr-8 mb-4 md:mb-0">
                    <div className={`${cardStyle} p-6 rounded-lg shadow-lg`}>
                      <h3 className="text-xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                        {event.year}
                      </h3>
                      <h4 className="text-lg font-semibold mb-3">{event.title}</h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {event.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Center marker */}
                  <div className="w-full md:w-2/12 flex justify-center">
                    <div className={`${markerSize} rounded-full border-4 border-white dark:border-gray-800 z-10`}></div>
                  </div>
                  
                  {/* Right space */}
                  <div className="w-full md:w-5/12"></div>
                </>
              ) : (
                <>
                  {/* Left space */}
                  <div className="w-full md:w-5/12"></div>
                  
                  {/* Center marker */}
                  <div className="w-full md:w-2/12 flex justify-center">
                    <div className={`${markerSize} rounded-full border-4 border-white dark:border-gray-800 z-10`}></div>
                  </div>
                  
                  {/* Right content */}
                  <div className="w-full md:w-5/12 md:pl-8">
                    <div className={`${cardStyle} p-6 rounded-lg shadow-lg`}>
                      <h3 className="text-xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                        {event.year}
                      </h3>
                      <h4 className="text-lg font-semibold mb-3">{event.title}</h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
