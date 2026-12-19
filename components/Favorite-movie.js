import React from "react";
import Image from "next/image";
import Link from "next/link";

function FavoriteMovie({ title, img, genre, id }) {
  return (
    <>
      <div>
        <Link href={`/movies/${id}`}>
          <div className="cursor-pointer ">
            {/* Img */}
            <div>
              <Image
                src={img}
                alt="توضیح تصویر"
                width={200}
                height={200}
                className="mt-8 mb-3 rounded-xl"
              />
            </div>
            {/* Name Movie */}
            <div>
              <p className="text-lg">{title}</p>
            </div>
            <div>
              <span className="text-amber-300">{genre}</span>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}

export default FavoriteMovie;
