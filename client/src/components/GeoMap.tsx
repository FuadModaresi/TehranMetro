import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { MapPin } from "lucide-react";
import { lines, stations, type Station } from "../lib/metro";
import graphData from "../data/graph.json";

type Lang = "en" | "fa";

type GeoMapProps = {
  origin: Station | null;
  dest: Station | null;
  lang: Lang;
  onPick: (s: Station) => void;
  onPickOrigin: (s: Station) => void;
};

const copy = {
  en: {
    geo: "Station coordinates",
    hint: "Tap a station to set the starting point, confirm it, then tap the destination station.",
    start: "Starting point",
    confirm: "Confirm start",
    cancel: "Cancel",
  },
  fa: {
    geo: "مختصات ایستگاه",
    hint: "برای نقطه شروع، یک ایستگاه بزنید، تأیید کنید، سپس ایستگاه مقصد را انتخاب کنید.",
    start: "مبدا",
    confirm: "تأیید مبدا",
    cancel: "لغو",
  },
};

type Stage = "start" | "confirmStart" | "dest";

export default function GeoMap({
  origin,
  dest,
  lang,
  onPick,
  onPickOrigin,
}: GeoMapProps) {
  const all = stations.filter(s => s.location);
  const lats = all.map(s => s.location.lat);
  const lngs = all.map(s => s.location.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const xy = (s: Station) => ({
    x: 35 + ((s.location.lng - minLng) / (maxLng - minLng)) * 530,
    y: 35 + ((maxLat - s.location.lat) / (maxLat - minLat)) * 380,
  });

  const [stage, setStage] = useState<Stage>("start");
  const [pendingStart, setPendingStart] = useState<Station | null>(null);
  const [zoom, setZoom] = useState(1);

  const draggingRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleGripDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleGripMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !dragStartRef.current) return;
    setZoom(z => {
      const next = z + (e.clientX - dragStartRef.current!.x) * 0.002;
      return Math.min(1.6, Math.max(0.6, next));
    });
  };

  const handleGripUp = () => {
    draggingRef.current = false;
  };

  const handleStationClick = (s: Station) => {
    if (stage === "start") {
      setPendingStart(s);
      setStage("confirmStart");
    } else if (stage === "confirmStart") {
      if (pendingStart && s.id !== pendingStart.id) {
        onPickOrigin(pendingStart);
        onPick(s);
        setPendingStart(null);
        setStage("dest");
      } else {
        setPendingStart(null);
        setStage("start");
      }
    } else {
      onPick(s);
      setStage("dest");
    }
  };

  const confirmStart = () => {
    if (pendingStart) {
      onPickOrigin(pendingStart);
      setPendingStart(null);
      setStage("dest");
    }
  };

  return (
    <div className="geo-wrap">
      <div className="map-disclaimer">
        <MapPin size={14} /> {copy[lang].geo} · dataset coordinates · geographic
        projection
      </div>
      {stage === "confirmStart" && pendingStart && (
        <div className="geo-confirm-bar">
          <span>
            {copy[lang].start}: <b>{pendingStart.names.en}</b>
          </span>
          <button onClick={confirmStart}>{copy[lang].confirm}</button>
          <button
            onClick={() => {
              setPendingStart(null);
              setStage("start");
            }}
          >
            {copy[lang].cancel}
          </button>
        </div>
      )}
      <div className="geo-map-area">
        <svg
          viewBox={`0 0 ${600 * zoom} ${450 * zoom}`}
          role="img"
          aria-label="Geographic metro station map"
        >
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d={`M${60 + i * 70} 0V450`}
              stroke="#243247"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={`h${i}`}
              d={`M0 ${70 + i * 65}H600`}
              stroke="#243247"
              strokeWidth="1"
            />
          ))}
          {((graphData as any).routes as any[]).map((r, idx) => {
            const col = lines.find(l => l.id === r.lineId)?.color || "#fff";
            const pts = r.stops
              .map((x: any) => all.find(s => s.id === x.stationId))
              .filter(Boolean)
              .map((s: Station) => {
                const p = xy(s);
                return `${p.x},${p.y}`;
              })
              .join(" ");
            return (
              <polyline
                key={idx}
                points={pts}
                fill="none"
                stroke={col}
                strokeOpacity=".44"
                strokeWidth="3"
              />
            );
          })}
          {all.map(s => {
            const p = xy(s);
            const isA = s.id === origin?.id;
            const isB = s.id === dest?.id;
            const isPending = pendingStart?.id === s.id;
            const clickable =
              stage === "start" ||
              stage === "dest" ||
              (stage === "confirmStart" && s.id !== pendingStart?.id);
            return (
              <g
                key={s.id}
                onClick={() => clickable && handleStationClick(s)}
                className="map-station"
                style={{ cursor: clickable ? "pointer" : "default" }}
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isA || isB || isPending ? 8 : 3.2}
                  fill={
                    isA
                      ? "#21d3bd"
                      : isB
                        ? "#fff"
                        : isPending
                          ? "#f1cb3b"
                          : "#111c2d"
                  }
                  stroke={isA || isB || isPending ? "#fff" : "#8ea0b5"}
                  strokeWidth={isA || isB || isPending ? 3 : 1.5}
                />
                {(isA || isB || isPending) && (
                  <text x={p.x + 10} y={p.y - 8} fill="#fff" fontSize="11">
                    {s.names.en}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div
          className="geo-resize-grip"
          onPointerDown={handleGripDown}
          onPointerMove={handleGripMove}
          onPointerUp={handleGripUp}
          onPointerCancel={handleGripUp}
        >
          ⋮
        </div>
      </div>
      <p className="map-note">{copy[lang].hint}</p>
    </div>
  );
}
