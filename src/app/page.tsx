'use client'

import { Button } from "ui";
import {
    IconMinus,
    IconPause,
    IconPlay,
    IconPlus,
    IconRefresh,
} from "justd-icons";
import {useEffect, useState} from "react";

export default function Home() {
    const [timer, setTimer] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval: string | number | NodeJS.Timeout | undefined;
        if (isRunning) {
            if (timer > 0) {
                interval = setInterval(() => {
                    setTimer(prev => prev - 1);
                }, 1000);
            }
        }
        return () => clearInterval(interval);
    }, [isRunning, timer]);

    const switchTimer = () => {
        setIsRunning(prev => !prev);
    };

    const modifyTimer = (seconds: number, type: string) => {
        if (type === "add") {
            setTimer(prev => prev + seconds);
        } else if (type === "remove") {
            setTimer(prev => (prev - seconds >= 0 ? prev - seconds : 0));
        }
    }

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    };

    return (
        <>
            <div className='mx-auto items-center justify-center min-h-screen flex flex-col'>
                <h1 className='text-[75px] mb-4' style={{ fontFamily: "Darlington" }}>Timer</h1>
                <div className='flex justify-center items-center gap-2'>
                    <Button intent='outline' size={"square-petite"} onPress={() => modifyTimer(60, "remove")}>
                        <IconMinus />
                    </Button>
                    <h2 className='text-2xl font-bold text-white'>{formatTime(timer)}</h2>
                    <Button intent='outline' size={"square-petite"} onPress={() => modifyTimer(60, "add")}>
                        <IconPlus />
                    </Button>
                </div>
                <div className='flex gap-[13px] mt-2'>
                    <Button intent='outline' onPress={switchTimer}>
                        {isRunning ? <IconPause /> : <IconPlay />}
                    </Button>
                    <Button intent='outline' onPress={() => setTimer(0)}>
                        <IconRefresh />
                    </Button>
                </div>
            </div>
        </>
    );
}
