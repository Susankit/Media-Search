import React from "react";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCollection,
  addedToast,
  removeCollection,
  removedToast,
} from "../redux/features/collectionSlice";
import { Link } from "react-router-dom";
import PreviewPage from "../pages/PreviewPage";

const ResultCard = ({ item }) => {
  const videoRef = useRef(null);

  const handleMouseEnter = (e) => {
    const video = e.currentTarget;

    video.play().catch((error) => {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    });
  };

  const handleMouseLeave = (e) => {
    const video = e.currentTarget;
    video.pause();
    video.currentTime = 0;
  };

  const dispatch = useDispatch();
  const col = useSelector((state) => state.collection.items);

  const isSaved = col.some((elem) => elem.id === item.id);

  const addToCollection = (item) => {
    dispatch(addCollection(item));
    dispatch(addedToast());
  };

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item));
    dispatch(removedToast());
  };

  return (
    <div className="w-[16vw] h-60 relative rounded-xl overflow-hidden">
      <Link to="/preview" state={{ item: item }}>
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.thumbnail}
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            ref={videoRef}
            onMouseEnter={(e) => {
              handleMouseEnter(e);
            }}
            onMouseLeave={(e) => {
              handleMouseLeave(e);
            }}
            className="h-full w-full object-cover object-center hover:scale-110 transition-transform "
            loop
            muted
            poster={item.thumbnail}
            src={item.src}
          ></video>
        ) : (
          ""
        )}
      </Link>
      <div
        id="bottom"
        className="flex justify-between gap-3 items-center w-full px-4 py-6 absolute bottom-0 text-white"
      >
        <h2 className="text-lg font-semibold capitalize h-14 overflow-hidden">
          {item.title}
        </h2>

        <button
          onClick={() => {
            if (isSaved) {
              removeFromCollection(item);
            } else {
              addToCollection(item);
            }
          }}
          className=" text-white text-2xl rounded cursor-pointer active:scale-95  px-3 py-1"
        >
          <i className={isSaved ? "ri-bookmark-fill" : "ri-bookmark-line"}></i>
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
