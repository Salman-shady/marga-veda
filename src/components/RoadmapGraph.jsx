import { useMemo } from "react"
import { useParams } from "react-router-dom"

import ReactFlow, {
  Background,
  Controls,
  MarkerType,
} from "reactflow"

import "reactflow/dist/style.css"

import courses from "../data/courses.json"

function RoadmapGraph() {

  const { courseId } = useParams()

  // Current Root Course
  const rootCourse = courses.find(
    (course) => course.id === courseId
  )

  // Generate Graph
  const { nodes, edges } = useMemo(() => {

    const generatedNodes = []
    const generatedEdges = []

    const visited = new Set()

    function buildGraph(course, x = 0, y = 0, level = 0) {

      if (!course || visited.has(course.id)) return

      visited.add(course.id)

      // Node Colors
      let borderColor = "#00ffcc"

      if (course.level?.includes("Postgraduate")) {
        borderColor = "#3b82f6"
      }

      if (course.level?.includes("Doctor")) {
        borderColor = "#ff00ff"
      }

      if (course.level?.includes("Post-Doctoral")) {
        borderColor = "#f59e0b"
      }

      // NODE
      generatedNodes.push({
        id: course.id,

        position: { x, y },

        data: {
          label: (
            <div
              className="w-[280px] rounded-2xl border p-5 shadow-2xl bg-[#0f172a]"
              style={{
                borderColor,
                boxShadow: `0px 0px 20px ${borderColor}`,
              }}
            >

              {/* Level */}
              <div className="text-[11px] uppercase tracking-widest text-gray-400">
                {course.level}
              </div>

              {/* Name */}
              <h2
                className="text-lg font-bold mt-3"
                style={{ color: borderColor }}
              >
                {course.name}
              </h2>

              {/* Button */}
              <button
                className="mt-5 w-full py-3 rounded-xl font-bold text-sm transition-all duration-300"
                style={{
                  background: borderColor,
                  color: "#000",
                }}
              >
                VIEW INTELLIGENCE
              </button>

            </div>
          ),
        },

        style: {
          background: "transparent",
          border: "none",
        },
      })

      // NEXT COURSES
      const nextCourses = courses.filter((c) =>
        course.nextCourses?.includes(c.id)
      )

      nextCourses.forEach((nextCourse, index) => {

        const nextX = x + 450

        const nextY =
          y + (index - (nextCourses.length - 1) / 2) * 250

        // EDGE
        generatedEdges.push({
          id: `${course.id}-${nextCourse.id}`,

          source: course.id,
          target: nextCourse.id,

          animated: true,

          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: "#00ffcc",
          },

          style: {
            strokeWidth: 3,
            stroke:
              level === 0
                ? "#00ffcc"
                : level === 1
                ? "#3b82f6"
                : level === 2
                ? "#ff00ff"
                : "#f59e0b",

            filter:
              "drop-shadow(0px 0px 10px rgba(0,255,200,0.8))",
          },
        })

        // RECURSIVE BUILD
        buildGraph(
          nextCourse,
          nextX,
          nextY,
          level + 1
        )
      })
    }

    // START GRAPH
    buildGraph(rootCourse)

    return {
      nodes: generatedNodes,
      edges: generatedEdges,
    }

  }, [courseId, rootCourse])

  return (
    <div className="w-full h-screen bg-black">

      {/* Top Overlay */}
      <div className="absolute top-5 left-5 z-50">

        <div className="bg-[#0f172a]/80 backdrop-blur-md border border-cyan-400 rounded-2xl px-6 py-4 shadow-2xl">

          <h1 className="text-2xl font-extrabold text-cyan-300">
            MargaVeda Intelligence Graph
          </h1>

          <p className="text-gray-400 mt-2">
            Dynamic Academic Roadmap Visualization
          </p>

        </div>

      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        minZoom={0.2}
        maxZoom={1.5}
      >

        {/* Dark Grid Background */}
        <Background
          gap={25}
          size={1}
          color="#1e293b"
        />

        {/* Controls */}
        <Controls />

      </ReactFlow>

    </div>
  )
}

export default RoadmapGraph