
type ContainerLayoutProps = {
    typeId: string;
    label: string;
    height?: number;
};

export function ContainerLayout({typeId, label, height = 200} : ContainerLayoutProps) {

    // Take into consider outer container's p-2 padding with -16 removal
    const availableHeight = height - 16;

    switch (typeId) {
        case 'single-big':
        return (
            <div className="w-full">
                <div
                    style={{ height: `${availableHeight}px` }}
                    className="w-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
            </div>
        );

        case 'two-small':
        return (
            <div
            className="grid grid-cols-2 gap-2 w-full"
            style={{ height: `${availableHeight}px` }}
            >
                <div
                key="1"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="2"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
            </div>
        );

        case 'two-small-left':
        return (
            <div
            className="grid grid-cols-[2fr_1fr] gap-2 w-full"
            style={{ height: `${availableHeight}px` }}
            >
                <div
                key="1"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="2"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
            </div>
        );

        case 'two-small-right':
        return (
            <div
            className="grid grid-cols-[1fr_2fr] gap-2 w-full"
            style={{ height: `${availableHeight}px` }}
            >
                <div
                key="1"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="2"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
            </div>
        );

        case 'three-small':
        return (
            <div
            className="grid grid-cols-3 gap-2 w-full"
            style={{ height: `${availableHeight}px` }}
            >
            <div
                key="1"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="2"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="3"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
            </div>
        );

        case 'six-small':
        return (
            <div
            className="grid grid-cols-3 grid-rows-2 gap-2 w-full"
            style={{ height: `${availableHeight}px` }}
            >
            <div
                key="1"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="2"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="3"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="4"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="5"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="6"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
            </div>
        );

        case 'nine-small':
        return (
            <div
            className="grid grid-cols-3 grid-rows-3 gap-2 w-full"
            style={{ height: `${availableHeight}px` }}
            >
            <div
                key="1"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="2"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="3"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="4"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="5"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="6"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="7"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="8"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
                <div
                key="9"
                className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
                >

                </div>
            </div>
        );

        default:
            return <div>{label}</div>;
    }
}
