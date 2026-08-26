'use client'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Link from 'next/link'

export default function Home() {
    gsap.registerPlugin(useGsap)
    return (
        <section className="flex min-h-screen scrollbar-none flex-col items-center justify-center">
            <div className="flex min-w-full items-center justify-between px-8">
                <h1 className="text-7xl font-medium">
                    PROJECT:
                    <span
                        id="title-highlight"
                        className="text-background bg-highlight p-1 text-8xl"
                    >
                        A
                    </span>
                    <span>TLAS</span>
                </h1>
                <Link
                    href={'/auth/sign-in'}
                    className="text-2xl font-light uppercase"
                >
                    start your journey{' '}
                    <span className="text-highlight inline-block">here</span>
                </Link>
            </div>
            <div className="pracice bg-highlight absolute h-[100px] w-[100px] rounded-2xl"></div>
        </section>
    )
}
