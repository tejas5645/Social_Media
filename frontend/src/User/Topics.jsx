import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { IoChevronDown, IoChevronForward } from "react-icons/io5";
import axiosInstance from "../axiosInstance";

function Topics() {
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [subtopics, setSubtopics] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get("/topics/getTopics");
        setTopics(response.data.topics || []);
      } catch (error) {
        console.error("Error fetching topics:", error);
        alert("Failed to load topics");
      } finally {
        setLoading(false);
      }
    };
    fetchTopics();
  }, []);

  const handleTopicClick = async (topicId) => {
    if (subtopics[topicId]) {
      setSubtopics((prev) => {
        const copy = { ...prev };
        delete copy[topicId];
        return copy;
      });
      return;
    }

    try {
      setLoading(true);
      const response = await axiosInstance.get(`/topics/getSubTopics/${topicId}`);
      setSubtopics((prev) => ({
        ...prev,
        [topicId]: response.data.subtopics || [],
      }));
    } catch (error) {
      console.error("Error fetching subtopics:", error);
      alert("Failed to load subtopics");
    } finally {
      setLoading(false);
    }
  };

  const goToSubtopicPosts = (subtopicId) => {
    navigate(`/subtopic/${subtopicId}`);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Topics & Subtopics 🧠</h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="px-5 py-2 border border-neutral-700 hover:border-blue-500 text-neutral-300 rounded-lg transition mb-8 block mx-auto"
        >
          Back to Dashboard
        </button>

        {loading && <p className="text-neutral-400 text-center mb-4">Loading...</p>}

        <div className="space-y-3">
          {topics.map((topic) => {
            const isOpen = !!subtopics[topic.topicsid];

            return (
              <div key={topic.topicsid}>
                {/* Topic Row */}
                <div
                  onClick={() => handleTopicClick(topic.topicsid)}
                  className="w-full flex items-center justify-between cursor-pointer 
                  bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 
                  rounded-lg px-4 py-4 text-lg font-medium transition"
                >
                  <span>{topic.topic_name}</span>
                  {isOpen ? (
                    <IoChevronDown className="text-neutral-400 text-xl" />
                  ) : (
                    <IoChevronForward className="text-neutral-400 text-xl" />
                  )}
                </div>

                {/* Subtopics Dropdown */}
                {isOpen && (
                  <div className="pl-6 mt-2 space-y-2 animate-fadeIn">
                    {subtopics[topic.topicsid].length > 0 ? (
                      subtopics[topic.topicsid].map((sub) => (
                        <div
                          key={sub.subtpicsid}
                          onClick={() => goToSubtopicPosts(sub.subtpicsid)}
                          className="cursor-pointer text-neutral-300 border-l border-neutral-700 pl-3 py-1
                          hover:text-white hover:border-blue-500 transition"
                        >
                          • {sub.subtopic_name}
                        </div>
                      ))
                    ) : (
                      <p className="text-neutral-500 text-sm">No subtopics found.</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Topics;
