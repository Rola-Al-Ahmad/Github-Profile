import { useEffect, useRef, useState } from "react";

export default function useEllipsis(deps = []) {
    const ref = useRef(null);
    const [isEllipsed, setIsEllipsed] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (el && el.offsetWidth < el.scrollWidth) {
            setIsEllipsed(true);
        } else {
            setIsEllipsed(false);
        }
    }, deps);

    return [ref, isEllipsed];
}

