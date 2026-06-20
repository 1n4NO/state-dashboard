import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useDashboardStore } from '../store/dashboardStore';

interface Feature {
  properties: {
    NAME_1?: string;
    ST_NAME?: string;
    AC_NAME?: string;
  };
  geometry: any;
}

interface GeoData {
  features: Feature[];
}

export const Map: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const { level, setLevel, selectedRegion, setSelectedRegion, searchTerm } = useDashboardStore();

  useEffect(() => {
    const drawMap = async () => {
      if (!svgRef.current) return;

      const svg = d3.select(svgRef.current);
      svg.selectAll("*").remove(); // Clear previous rendering
      
      const width = 600;
      const height = 500;
      
      let geoData: GeoData | null = null;

      // Determine data source and filter based on level and search term
      if (level === 'india') {
        const fullData = await d3.json('/india_state.geojson') as GeoData;
        geoData = {
          ...fullData,
          features: fullData.features.filter((f: Feature) => 
            f.properties.NAME_1?.toLowerCase().includes(searchTerm.toLowerCase())
          )
        };
      } else if (level === 'state' && selectedRegion) {
        const fullData = await d3.json('/india_ac.geojson') as GeoData;
        
        // Filter features by the selected state AND search term
        geoData = {
          ...fullData,
          features: fullData.features.filter((f: Feature) => 
            f.properties.ST_NAME?.toUpperCase() === selectedRegion.toUpperCase() &&
            f.properties.AC_NAME?.toLowerCase().includes(searchTerm.toLowerCase())
          )
        };
      } else {
        return;
      }

      if (!geoData || geoData.features.length === 0) return;

      const projection = d3.geoMercator().fitSize([width, height], geoData as any);
      const path = d3.geoPath().projection(projection);

      svg.selectAll("path")
        .data(geoData.features)
        .enter()
        .append("path")
        .attr("d", path as any)
        .attr("fill", "#cbd5e1")
        .attr("stroke", "#475569")
        .attr("stroke-width", 0.5)
        .on("click", (_event, d: Feature) => {
          if (level === 'india' && d.properties.NAME_1) {
            setSelectedRegion(d.properties.NAME_1);
            setLevel('state');
          }
        })
        .on("mouseover", function() {
            d3.select(this).attr("fill", "#94a3b8");
        })
        .on("mouseout", function() {
            d3.select(this).attr("fill", "#cbd5e1");
        })
        .append("title")
        .text((d: Feature) => level === 'india' ? d.properties.NAME_1 || 'Unknown' : d.properties.AC_NAME || 'Unknown');
    };

    drawMap();
  }, [level, selectedRegion, setLevel, setSelectedRegion, searchTerm]);

  return <svg ref={svgRef} className="w-full h-[500px]" viewBox="0 0 600 500" />;
};
