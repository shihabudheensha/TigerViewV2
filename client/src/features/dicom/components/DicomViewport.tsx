import { useEffect, useRef } from "react";

import { RenderingEngine, Enums, type Types } from "@cornerstonejs/core";

import { initializeCornerstone } from "../cornerstone/cornerstoneInit";

const RENDERING_ENGINE_ID = "tiger-view-engine";
const VIEWPORT_ID = "tiger-view-viewport";

interface DicomViewportProps {
  fileId: number;
}

export default function DicomViewport({ fileId }: DicomViewportProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  const renderingEngineRef = useRef<RenderingEngine | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadImage = async () => {
      try {
        await initializeCornerstone();

        if (cancelled) {
          return;
        }

        const element = elementRef.current;

        if (!element) {
          throw new Error("Viewport element not found");
        }

        //Create RenderingEngine only once.
        if (!renderingEngineRef.current) {
          renderingEngineRef.current = new RenderingEngine(RENDERING_ENGINE_ID);

          renderingEngineRef.current.enableElement({
            viewportId: VIEWPORT_ID,
            element,
            type: Enums.ViewportType.STACK,
          });

          //console.log("Rendering engine created");
        }

        const viewport = renderingEngineRef.current.getViewport(
          VIEWPORT_ID,
        ) as Types.IStackViewport;

        const imageId = `wadouri:https://localhost:7182/api/Dicom/images/${fileId}/file`;

        //console.log("Loading image:", imageId);

        await viewport.setStack([imageId]);

        if (cancelled) {
          return;
        }

        viewport.resetCamera();
        viewport.render();

        //console.log("DICOM rendered successfully");
      } catch (error) {
        if (!cancelled) {
          console.error("TigerView DICOM error:", error);
        }
      }
    };

    loadImage();

    return () => {
      cancelled = true;
    };
  }, [fileId]);

  //Destroy RenderingEngine only when DicomViewport itself is unmounted.
  useEffect(() => {
    return () => {
      renderingEngineRef.current?.destroy();
      renderingEngineRef.current = null;
    };
  }, []);

  return (
    <div
      ref={elementRef}
      style={{
        width: "512px",
        height: "512px",
        position: "relative",
        background: "black",
        overflow: "hidden",
      }}
    />
  );
}
