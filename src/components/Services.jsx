import { useEffect, useMemo, useState, useRef} from "react";
import ServiceCards from "./Cards/ServiceCards";
import "./Services.css";

const SERVICES_LIST = [
  { title: "Bathroom", id: 1, description: "Blah blah blah", image: "/Images/bathroom.jpg" },
  { title: "Concrete", id: 2, description: "Blah blah blah", image: "/Images/concrete.jpg" }, 
  { title: "Ceramic / Tiles", id: 3, description: "Blah blah blah", image: "/Images/tiles_installation.jpg" },
  { title: "Carpentry", id: 4, description: "Blah blah blah", image: "/Images/carpentry.jpg" },
  { title: "Fences", id: 5, description: "Blah blah blah", image: "/Images/fence.jpg" },
  { title: "Kitchen", id: 6, description: "Blah blah blah", image: "/Images/kicthen.jpg" },
  { title: "Plaster", id: 7, description: "Blah blah blah", image: "/Images/plaster.jpg" },
  { title: "Painting", id: 8, description: "Blah blah blah", image: "/Images/painting.jpg" },
  { title: "Sheet Rock", id: 9, description: "Blah blah blah", image: "/Images/sheet rock.jpeg" },
  { title: "Roofing", id: 10, description: "Blah blah blah", image: "/Images/roof.jpg" }
];

export default function Services() {
  const [animate, setAnimate] = useState(false);
  const innerRef = useRef(null);

  // accessibility check
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReduced) {
      setAnimate(true);
    }
  }, []);

  // duplicate content only when animating
  const renderedServices = useMemo(() => {
    return animate ? [...SERVICES_LIST, ...SERVICES_LIST] : SERVICES_LIST;
  }, [animate]);
  //track scroll width and cut out 
  useEffect(() => {
    if (!innerRef.current) return;

    const totalWidth = innerRef.current.scrollWidth;
    const distance = Math.round(totalWidth / 2); 
    innerRef.current.style.setProperty(
      "--scroll-distance",
      `${distance}px`
    );
  }, []);

  return (
    <section className="service-section">
      <div className="service-info">
        <p className="title">Our Services</p>
        <p className="info"> What We Offer </p>
      </div>
      <div
        className="service_display"
        data-animated={animate ? "true" : "false"}
      >
        <div className="service_inner" ref = {innerRef}>
          {renderedServices.map((service, index) => (
            <ServiceCards
              key={`${service.id}-${index}`}
              item={service}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// We offer full services of restoration and designs home improvement 