import React, { useState, useEffect } from 'react';

const CompanyFeed = () => {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    // Simulating fetching company data from an API
    fetch('https://api.example.com/companies')
      .then((response) => response.json())
      .then((data) => setCompanies(data))
      .catch((error) => console.error('Error fetching data: ', error));
  }, []);

  return (
    <div className="container mx-auto mt-6">
      <h2 className="text-2xl font-semibold mb-4">Company Feed</h2>
      {companies.map((company, index) => (
        <div key={index} className="bg-white p-4 mb-4 shadow-md rounded-lg">
          <div className="flex items-center">
            <img
              src={company.profilePictureUrl}
              alt={`${company.name}'s Profile`}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="ml-4">
              <h3 className="text-xl font-semibold">{company.name}</h3>
              <p className="text-gray-500">{company.industry}</p>
            </div>
          </div>
          <div className="mt-4">
            <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 focus:outline-none">
              Book Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CompanyFeed;
