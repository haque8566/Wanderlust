
  let maptoken = mapToken;
  //in this code give you (https://docs.mapbox.com/mapbox-gl-js/guides/?utm_source=chatgpt.com)
    const map = new mapboxgl.Map({
        accessToken:maptoken,
        container: 'map', // container ID
        center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });



    
    // marker

    // console.log(coordinates);
   const marker1 = new mapboxgl.Marker({ color: "red" })
    
        .setLngLat(listing.geometry.coordinates)
        .setPopup(new mapboxgl.Popup({offset: 25})
    
    .setHTML(`<h4>${listing.location}</h4> <p>Exact location provided after booking</p>`
      
    )
    .setMaxWidth("300px"))
        .addTo(map);

       