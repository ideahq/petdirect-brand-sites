import React, { useRef } from 'react';
import { Button, Stack } from 'react-bootstrap';
import { ChevronLeft, ChevronRight } from 'react-feather';

interface SlidesProps {
    slides: {
        url: string;
        image: string;
        name?: string;
    }[];
}

const Slides: SlidesProps = ({slides}) => {
    const scroller = useRef<HTMLDivElement>(null);
    const controls = ['left', 'right'];

    const handleClick = (direction: 'left' | 'right') => {
        if (!scroller.current) return;
        const scrollerEl = scroller.current;
        const slideEls = scrollerEl.children as HTMLCollectionOf<HTMLElement>;
        if (slideEls.length < 2) return;

        // Distance between the starts of two slides (slide width + gap). Scrolling to an
        // exact multiple of this lands precisely on a snap point, rather than relying on
        // the browser's scroll-snap to round up (which Safari doesn't do reliably).
        const step = slideEls[1].offsetLeft - slideEls[0].offsetLeft;
        const currentIndex = Math.round(scrollerEl.scrollLeft / step);
        const targetIndex = currentIndex + (direction === 'left' ? -1 : 1);
        const maxScroll = scrollerEl.scrollWidth - scrollerEl.clientWidth;
        const left = Math.min(Math.max(targetIndex * step, 0), maxScroll);

        scrollerEl.scrollTo({ left, behavior: 'smooth' });
    };
    
    return (
        <div className="slides">
            {slides.length > 3 && (
                <React.Fragment>
                    {controls.map((control, i) =>
                        <div className="slide-button" key={i}>
                            <Button
                                variant="link"
                                className="slide-button-control"
                                aria-label={control === 'left' ? 'Previous products' : 'Next products'}
                                onClick={() => handleClick(control)}
                            >
                                {control === 'left' ? (
                                    <ChevronLeft />
                                ) : (
                                    <ChevronRight />
                                )}
                            </Button>
                        </div>
                    )}
                </React.Fragment>
            )}
            <div ref={scroller} className="slide-scroller">
                {slides.map((slide, i) =>
                    <Stack
                        as="a"
                        href={slide.url}
                        gap={3}
                        className="slide"
                        key={i}
                        target={slide.url === '#' ? undefined : "_blank"}
                    >
                        <img src={slide.image} />
                        {!!slide.name && (
                            <span className="h4">
                                {slide.name}
                            </span>
                        )}
                    </Stack>
                )}
            </div>
        </div>
    );
}

export default Slides;
