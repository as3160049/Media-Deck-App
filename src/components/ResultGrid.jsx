import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos, fetchGif } from "../api/mediaApi";
import {
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
import { useEffect } from "react";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  useEffect(
    function () {
      const controller = new AbortController();

      const getData = async () => {
        try {
          dispatch(setLoading());
          let data = [];
          if (activeTab === "photos") {
            let response = await fetchPhotos(query, 1, 16, controller.signal);
            data = response.map((item) => ({
              id: item.id,
              type: "photo",
              title: item.alt_description,
              thumbnail: item.urls.thumb,
              src: item.urls.small || item.urls.thumb,
              url: item.links.html,
            }));
          }
          if (activeTab === "videos") {
            let response = await fetchVideos(query, 12, controller.signal);
            data = response.map((item) => ({
              id: item.id,
              type: "video",
              title: item.name,
              thumbnail: item.videos.medium.thumbnail,
              src: item.videos.small?.url || item.videos.medium.url,
              url: item.videos.medium.url,
            }));
          }
          if (activeTab === "gif") {
            let response = await fetchGif(query, 12, controller.signal);
            data = response.map((item) => ({
              id: item.id,
              type: "gif",
              title: item.title,
              thumbnail:
                item.images.fixed_width_small?.webp?.url ||
                item.images.fixed_width?.url ||
                item.images.original.url,
              src:
                item.images.fixed_width_small?.webp?.url ||
                item.images.fixed_width?.url ||
                item.images.original.url,
              url: item.url,
            }));
          }
          dispatch(setResults(data));
        } catch (err) {
          if (!controller.signal.aborted) {
            dispatch(setError(err.message));
          }
        }
      };
      getData();

      return () => controller.abort();
    },
    [query, activeTab, dispatch],
  );

  if (error) return <h1>{error}</h1>;

  return (
    <div className="grid grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-4 xl:grid-cols-5">
      {loading
        ? Array.from({ length: 12 }, (_, index) => (
            <div
              key={`skeleton-${index}`}
              className="h-80 animate-pulse rounded-xl bg-slate-700/70"
              aria-hidden="true"
            />
          ))
        : results.map((item) => <ResultCard key={`${item.type}-${item.id}`} item={item} />)}
    </div>
  );
};

export default ResultGrid;
