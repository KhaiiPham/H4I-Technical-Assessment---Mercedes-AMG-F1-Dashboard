import React, { useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function LapTimes() {
    const [lapTimes, setLapTimes] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    useEffect(() => {
        const fetchLapTimes = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 3000));

                const russell = await fetch('https://api.openf1.org/v1/laps?session_key=11253&driver_number=63');
                const russellData = await russell.json();

                const antonelli = await fetch('https://api.openf1.org/v1/laps?session_key=11253&driver_number=12');
                const antonelliData = await antonelli.json();

                const merged = russellData.map((lap, index) => ({
                    lap: lap.lap_number,
                    russell: lap.lap_duration,
                    antonelli: antonelliData[index]?.lap_duration
                }));
                setLapTimes(merged);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching lap times:', error);
                setLoading(false);
            }
        };

        fetchLapTimes();
    }, []);

    // const mockData = [
    //     { lap: 1, russell: 98.27, antonelli: 99.215 },
    //     { lap: 2, russell: 94.87, antonelli: 94.475 },
    //     { lap: 3, russell: 94.469, antonelli: 95.536 },
    //     { lap: 4, russell: 94.772, antonelli: 95.523 },
    //     { lap: 5, russell: 94.71, antonelli: 95.24 },
    //     { lap: 10, russell: 94.936, antonelli: 95.41 },
    //     { lap: 15, russell: 109.453, antonelli: 95.377 },
    //     { lap: 20, russell: 90.286, antonelli: 94.241 },
    //     { lap: 25, russell: 89.32, antonelli: 150.634 },
    //     { lap: 30, russell: 89.01, antonelli: 92.859 },
    //     { lap: 40, russell: 89.278, antonelli: 92.993 },
    //     { lap: 50, russell: 89.088, antonelli: 93.352 },
    //     { lap: 58, russell: 88.853, antonelli: 92.925 }
    // ];

    return (
        <div className="LapTimes">
            <h2>Lap Times</h2>
            <p>Comparison of lap times between drivers in the latest race</p>
            <p>2026 Japanese Grand Prix — Suzuka</p>
            <ResponsiveContainer width="100%" height={400}>
                <LineChart
                    data={lapTimes}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="lap" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Legend />
                    <Line
                        type="monotone"
                        dataKey="russell"
                        stroke="#00A19B"
                        dot={{
                            fill: 'var(--color-surface-base)',
                        }}
                        activeDot={{ r: 8 }}
                    />
                    <Line
                        type="monotone"
                        dataKey="antonelli"
                        stroke="#C8CCCE"
                        dot={{
                            fill: 'var(--color-surface-base)',
                        }}
                        activeDot={{ r: 8 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}  
