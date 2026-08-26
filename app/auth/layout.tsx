import React from 'react'

export default function authLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <section className="bg-highlight flex min-h-screen flex-col text-background ">
            {children}
        </section>
    )
}
