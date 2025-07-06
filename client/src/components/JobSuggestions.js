import React, { useEffect, useState } from 'react';
import axios from 'axios';

const JobSuggestions = ({ career }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!career) return;

    const fetchJobs = async () => {
      try {
        const options = {
          method: 'GET',
          url: 'https://jsearch.p.rapidapi.com/search',
          params: {
            query: career,
            page: '1',
            num_pages: '1'
          },
          headers: {
            'X-RapidAPI-Key': '162e5fa058msh83f2174e5d1e356p1cdb07jsn33dcdeb5e8e4',
            'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
          }
        };

        const res = await axios.request(options);
        setJobs(res.data.data.slice(0, 5)); // Top 5 jobs
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [career]);

  return (
    <div className="mt-10">
      <h3 className="text-xl font-bold mb-4 text-indigo-700">💼 Suggested Jobs for: {career}</h3>
      {loading ? (
        <p>Loading jobs...</p>
      ) : (
        <ul className="space-y-3">
          {jobs.map((job, i) => (
            <li key={i} className="bg-white p-4 rounded shadow hover:bg-gray-50">
              <p className="font-semibold">{job.job_title}</p>
              <p className="text-sm text-gray-600">{job.employer_name} - {job.job_city}</p>
              <a
                href={job.job_apply_link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm"
              >
                Apply Now →
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default JobSuggestions;
