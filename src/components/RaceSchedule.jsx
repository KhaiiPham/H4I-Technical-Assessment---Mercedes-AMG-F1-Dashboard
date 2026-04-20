import React, { useEffect, useState } from 'react';

const formatDate = (date) => new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(date));

export default function RaceSchedule() {
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [racesPerPage] = useState(20);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const response = await fetch('https://api.openf1.org/v1/meetings');
                const data = await response.json();
                if (Array.isArray(data)) {
                    setSchedule(data);
                } else {
                    setSchedule([]);
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching schedule:', error);
                setLoading(false);
            }
        };

        fetchSchedule();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [search]);

    if (loading) return <p>Loading...</p>;
    const filtered = schedule.filter(item =>
        item.meeting_name.toLowerCase().includes(search.toLowerCase()) ||
        item.location.toLowerCase().includes(search.toLowerCase()) ||
        item.country_code.toLowerCase().includes(search.toLowerCase()) ||
        formatDate(item.date_start).toLowerCase().includes(search.toLowerCase())
    );

    const indexOfLastRace = currentPage * racesPerPage;
    const indexOfFirstRace = indexOfLastRace - racesPerPage;
    const currentRaces = filtered.slice(indexOfFirstRace, indexOfLastRace);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(filtered.length / racesPerPage); i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="RaceSchedule">
            <form className="filter">
                <input type="text" placeholder="Enter race name..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </form>
            <table className="schedule">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Location</th>
                        <th>Date</th>
                        <th>Circuit</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        currentRaces.map((schedule) => {
                            return (
                                <tr key={schedule.meeting_key}>
                                    <td>{schedule.meeting_name}</td>
                                    <td>{schedule.location}, {schedule.country_code}</td>
                                    <td>{formatDate(schedule.date_start)}</td>
                                    <td><img src={schedule.circuit_image} alt={schedule.circuit_name} /></td>
                                </tr>
                            );
                        })
                    }
                </tbody>
            </table>
            <nav>
                <ul className="pagination">
                    <li>
                        <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} className="page-link">Prev</button>
                    </li>
                    {pageNumbers.map(number => (
                        <li key={number} className="page-item">
                            <a onClick={() => paginate(number)} href="#!"     className={`page-link ${currentPage === number ? 'active' : ''}`}>
                                {number}
                            </a>
                        </li>
                    ))}
                    <li>
                        <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === pageNumbers.length} className="page-link">Next</button>

                    </li>
                </ul>
            </nav>
        </div>
    );
}