import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {

  const dispatch = useDispatch()

  const addToCollection = (item) => {
    dispatch(addCollection(item))
    dispatch(addedToast())
  }

  return (
    <div className="relative h-80 w-full overflow-hidden rounded-xl bg-slate-800">
      <a target="_blank" rel="noreferrer" className="block h-full" href={item.url}>
        {item.type === "photo" || item.type === "gif" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title || "Media search result"}
            loading="lazy"
            decoding="async"
          />
        ) : (
          ""
        )}
        {item.type === "video" ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            controls
            playsInline
            preload="none"
            poster={item.thumbnail}
            src={item.src}
          ></video>
        ) : (
          ""
        )}
      </a>
      <div id="bottom" className="flex justify-between items-center w-full gap-2 px-2 py-4 absolute bottom-0 text-white">
        <h2 className="font-semibold text-lg h-14 overflow-hidden sm:text-sm capitalize ">{item.title}</h2>
        <button onClick={()=>{
          addToCollection(item)
        }} className="bg-indigo-500 text-white rounded px-3 py-1 cursor-pointer font-medium active:scale-95">Save</button>
      </div>
    </div>
  );
};

export default ResultCard;
