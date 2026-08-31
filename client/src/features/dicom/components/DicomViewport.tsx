import { useEffect, useRef } from "react";

import { RenderingEngine, Enums, type Types } from "@cornerstonejs/core";

import { ToolGroupManager, PanTool, ZoomTool } from "@cornerstonejs/tools";

import { initializeCornerstone } from "../cornerstone/cornerstoneInit";

import { API_BASE_URL } from "../../../constants/api";
import {
  DICOM_TOOLS,
  type DicomActiveTool,
} from "../../../constants/dicomTools";

const RENDERING_ENGINE_ID = "tiger-view-engine";

const VIEWPORT_ID = "tiger-view-viewport";

const TOOL_GROUP_ID = "tiger-view-tool-group";

interface DicomViewportProps {
  fileId: number;
  activeTool: DicomActiveTool;
  resetView: number;
}

export default function DicomViewport({
  fileId,
  activeTool,
  resetView,
}: DicomViewportProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const renderingEngineRef = useRef<RenderingEngine | null>(null);
  const viewerInitializationRef = useRef<Promise<void> | null>(null);
  const initializedRef = useRef(false);

  // INITIALIZE VIEWER Runs once when DicomViewport mounts.
  useEffect(() => {
    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;

    const initializeViewer = async () => {
      await initializeCornerstone();

      if (cancelled) {
        return;
      }
      if (initializedRef.current) {
        return;
      }

      const element = elementRef.current;
      if (!element) {
        throw new Error("DICOM viewport element not found");
      }

      const renderingEngine = new RenderingEngine(RENDERING_ENGINE_ID);
      renderingEngineRef.current = renderingEngine;

      renderingEngine.enableElement({
        viewportId: VIEWPORT_ID,
        element,
        type: Enums.ViewportType.STACK,
      });

      // Resize Cornerstone whenever the container changes size
      resizeObserver = new ResizeObserver(() => {
        if (!cancelled) {
          renderingEngine.resize();
        }
      });
      resizeObserver.observe(element);

      //Create / get ToolGroup
      let toolGroup = ToolGroupManager.getToolGroup(TOOL_GROUP_ID);
      if (!toolGroup) {
        toolGroup = ToolGroupManager.createToolGroup(TOOL_GROUP_ID);
      }
      if (!toolGroup) {
        throw new Error("Failed to create DICOM ToolGroup");
      }

      //Add Pan to ToolGroup
      const existingPan = toolGroup.getToolInstance(PanTool.toolName);
      if (!existingPan) {
        toolGroup.addTool(PanTool.toolName);
      }

      //Add Zoom to ToolGroup
      if (!toolGroup.getToolInstance(ZoomTool.toolName)) {
        toolGroup.addTool(ZoomTool.toolName);
      }

      const existingViewport = toolGroup.viewportsInfo.find(
        (viewportInfo) =>
          viewportInfo.viewportId === VIEWPORT_ID &&
          viewportInfo.renderingEngineId === RENDERING_ENGINE_ID,
      );
      if (!existingViewport) {
        toolGroup.addViewport(VIEWPORT_ID, RENDERING_ENGINE_ID);
      }

      const registeredPan = toolGroup.getToolInstance(PanTool.toolName);
      if (!registeredPan) {
        throw new Error("PanTool was not registered with the ToolGroup");
      }

      toolGroup.setToolActive(PanTool.toolName, {
        bindings: [
          {
            mouseButton: 1,
          },
        ],
      });

      initializedRef.current = true;
    };

    viewerInitializationRef.current = initializeViewer();

    viewerInitializationRef.current.catch((error) => {
      if (!cancelled) {
        console.error("DICOM viewer initialization error:", error);
      }
    });

    return () => {
      cancelled = true;
      // Stop observing the viewport
      resizeObserver?.disconnect();
    };
  }, []);

  // LOAD DICOM, Runs whenever fileId changes.
  useEffect(() => {
    let cancelled = false;

    const loadDicom = async () => {
      try {
        // Wait until the viewer has been  initialized
        const initialization = viewerInitializationRef.current;

        if (initialization) {
          await initialization;
        } else {
          await initializeCornerstone();
        }

        if (cancelled) {
          return;
        }

        const renderingEngine = renderingEngineRef.current;
        if (!renderingEngine) {
          throw new Error("RenderingEngine is not initialized");
        }

        const viewport = renderingEngine.getViewport(
          VIEWPORT_ID,
        ) as Types.IStackViewport;

        if (!viewport) {
          throw new Error("Stack viewport not found");
        }

        const imageId = `wadouri:${API_BASE_URL}/Dicom/images/${fileId}/file`;
        await viewport.setStack([imageId]);

        // The user may have selected another image while this image was loading.
        if (cancelled) {
          return;
        }

        viewport.resetCamera();

        viewport.render();
      } catch (error) {
        if (!cancelled) {
          console.error(`Failed to load DICOM file ${fileId}:`, error);
        }
      }
    };

    loadDicom();

    return () => {
      cancelled = true;
    };
  }, [fileId]);

  //change viewer tools
  useEffect(() => {
    const toolGroup = ToolGroupManager.getToolGroup(TOOL_GROUP_ID);

    if (!toolGroup) {
      return;
    }

    if (activeTool === DICOM_TOOLS.PAN) {
      toolGroup.setToolActive(PanTool.toolName, {
        bindings: [{ mouseButton: 1 }],
      });

      toolGroup.setToolPassive(ZoomTool.toolName);
    }
    if (activeTool === DICOM_TOOLS.ZOOM) {
      toolGroup.setToolPassive(PanTool.toolName);

      toolGroup.setToolActive(ZoomTool.toolName, {
        bindings: [{ mouseButton: 1 }],
      });
    }
  }, [activeTool]);

  // reset viewport
  useEffect(() => {
    if (resetView === 0) {
      return;
    }

    const renderingEngine = renderingEngineRef.current;

    if (!renderingEngine) {
      return;
    }

    const viewport = renderingEngine.getViewport(
      VIEWPORT_ID,
    ) as Types.IStackViewport;

    if (!viewport) {
      return;
    }

    // Reset zoom, pan, rotation, etc.
    viewport.resetCamera();

    // Render the updated camera
    viewport.render();
  }, [resetView]);

  // CLEANUP Runs only when DicomViewport unmounts.
  useEffect(() => {
    return () => {
      // Destroy RenderingEngine.
      if (renderingEngineRef.current) {
        renderingEngineRef.current.destroy();

        renderingEngineRef.current = null;
      }

      // Destroy ToolGroup.
      const toolGroup = ToolGroupManager.getToolGroup(TOOL_GROUP_ID);

      if (toolGroup) {
        ToolGroupManager.destroyToolGroup(TOOL_GROUP_ID);
      }

      // Reset local state.
      initializedRef.current = false;

      viewerInitializationRef.current = null;
    };
  }, []);

  return (
    <div
      ref={elementRef}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        backgroundColor: "black",
        overflow: "hidden",
      }}
    />
  );
}
