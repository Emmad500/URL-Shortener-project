'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import { Circles } from 'react-loader-spinner';

const Shorten = () => {
  const [url, setUrl] = useState('');
  const [shorturl, setShorturl] = useState('');
  const [generated, setGenerated] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = () => {
    setLoading(true);
    const myHeaders = new Headers();
    myHeaders.append('Content-Type', 'application/json');

    const raw = JSON.stringify({
      url: url,
      shorturl: shorturl,
    });

    const requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow',
    };

    fetch('/api/generate', requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
        setUrl('');
        setShorturl('');
        console.log(result);
        alert(result.message);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  };

  return (
    <div className="mx-auto max-w-lg bg-gradient-to-br from-blue-100 to-blue-300 my-16 p-8 rounded-lg flex flex-col gap-4">
      <h1 className="font-bold text-2xl text-blue-600">Generate your Short URLs</h1>
      <div className="flex flex-col gap-2">
        <input
          type="text"
          value={url}
          className="bg-white px-4 py-2 focus:outline-blue-500 rounded-md"
          placeholder="Enter your URL"
          onChange={(e) => setUrl(e.target.value)}
        />
        <input
          type="text"
          value={shorturl}
          className="bg-white px-4 py-2 focus:outline-blue-500 rounded-md"
          placeholder="Enter your preferred URL text"
          onChange={(e) => setShorturl(e.target.value)}
        />
        <button
          onClick={generate}
          className="bg-blue-500 hover:bg-blue-600 transition rounded-lg shadow-lg p-3 py-1 my-2 font-bold cursor-pointer text-white"
        >
          Generate
        </button>
      </div>

      {loading && (
        <div className="flex justify-center">
          <Circles height="80" width="80" color="#4fa94d" ariaLabel="loading" />
        </div>
      )}

      {generated && (
        <>
        <div className="mt-6 bg-green-50 border border-green-300 text-green-700 p-4 rounded-md text-center">
        <span className="block font-medium">Your Short URL:</span>
          <code>
            <Link target="_blank" href={generated} className='underline text-blue-800'>
              {generated}
            </Link>
          </code>
          </div>
        </>
      )}
    </div>
  );
};

export default Shorten;