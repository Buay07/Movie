import axios from "axios";
import { TMDBResponse, Movie, TVShow, MovieDetail, TVDetail, Credits, VideoResponse } from "@/types/tmdb";

const TMDB_API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZTVhNTk3ZThhOGIzYjAxMDNmNTFiMjQ3ZGNlZGIwZSIsInN1YiI6IjYzZTBhNTJiY2QyMDQ2MDA4MWUyYjc3NyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ilB2m8xDnx3sNpkSMxUlOrWb9EINrAekXfwV-3Ksowg";
const BASE_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${TMDB_API_KEY}`,
  },
});

export const tmdb = {
  getPopular: async (type: "movie" | "tv", page: number = 1): Promise<TMDBResponse<Movie | TVShow>> => {
    const { data } = await api.get(`/${type}/popular`, {
      params: { language: "en-US", page },
    });
    return data;
  },
  getTopRated: async (type: "movie" | "tv", page: number = 1): Promise<TMDBResponse<Movie | TVShow>> => {
    const { data } = await api.get(`/${type}/top_rated`, {
      params: { language: "en-US", page },
    });
    return data;
  },
  getTrending: async (type: "movie" | "tv"): Promise<TMDBResponse<Movie | TVShow>> => {
    const { data } = await api.get(`/trending/${type}/day`, {
      params: { language: "en-US" },
    });
    return data;
  },
  getDetail: async (type: "movie" | "tv", id: string | number): Promise<MovieDetail | TVDetail | null> => {
    try {
      const { data } = await api.get(`/${type}/${id}`, {
        params: { language: "en-US" },
      });
      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(`Failed to fetch ${type} detail for ID ${id}: ${error.response?.status}`);
      }
      return null;
    }
  },
  getVideos: async (type: "movie" | "tv", id: string | number): Promise<VideoResponse> => {
    try {
      const { data } = await api.get(`/${type}/${id}/videos`);
      return data;
    } catch {
      return { results: [] };
    }
  },
  getCredits: async (type: "movie" | "tv", id: string | number): Promise<Credits> => {
    try {
      const { data } = await api.get(`/${type}/${id}/credits`, {
        params: { language: "en-US" },
      });
      return data;
    } catch {
      return { cast: [], crew: [] };
    }
  },
  search: async (query: string, page: number = 1): Promise<TMDBResponse<Movie | TVShow>> => {
    const { data } = await api.get("/search/multi", {
      params: {
        query,
        include_adult: false,
        language: "en-US",
        page,
      },
    });
    return data;
  },
};
