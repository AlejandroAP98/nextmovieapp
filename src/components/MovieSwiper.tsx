

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { type Movie } from "../lib/tmdb";

interface MovieSwiperProps {
  movies: Movie[] ;
  onEnd: () => void;
}

export default function MovieSwiper({ movies, onEnd }: MovieSwiperProps) {
  const [index, setIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(
    null
  );

  const handleSwipe = (direction: "left" | "right") => {
    setSwipeDirection(direction);
    setTimeout(() => {
      if (index + 1 < movies.length) {
        setIndex((prev) => prev + 1);
      } else {
        onEnd();
      }
      setSwipeDirection(null);
    }, 10);
  };

  const movie = movies[index];

  if (!movie) return <p className="text-gray-500 mt-8">No hay más películas.</p>;

  const cardVariants: Variants = {
    initial: { opacity: 0, scale: 0.85, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: (direction: "left" | "right" | null) => ({
      opacity: 0,
      x: direction === "right" ? 400 : -400,
      rotate: direction === "right" ? 25 : -25,
      scale: 0.9,
    }),
  };

  return (
    <div className="relative w-[320px] h-full min-h-[650px] flex items-center justify-center cursor-grab">
      <AnimatePresence mode="wait" custom={swipeDirection}>
        <motion.div
          key={movie.id}
          custom={swipeDirection}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0}
          onDragEnd={(_, info) => {
            if (info.offset.x > 120) handleSwipe("right");
            if (info.offset.x < -120) handleSwipe("left");
          }}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="absolute w-full h-full bg-base-200 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-center"
        >
          {movie.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="object-cover h-full w-full"
            />
          )}
          <div className="p-4 text-center">
            <h2 className="text-lg font-semibold">{movie.title}</h2>
            <div className="flex justify-between text-sm text-white items-center">
              <p className="text-sm text-white">{movie.release_date}</p>
              <p className="text-yellow-500 mt-1">⭐ {movie.vote_average}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
