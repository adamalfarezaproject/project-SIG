var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_DataTahun2024_1 = new ol.format.GeoJSON();
var features_DataTahun2024_1 = format_DataTahun2024_1.readFeatures(json_DataTahun2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DataTahun2024_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DataTahun2024_1.addFeatures(features_DataTahun2024_1);
var lyr_DataTahun2024_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DataTahun2024_1, 
                style: style_DataTahun2024_1,
                popuplayertitle: 'Data Tahun 2024',
                interactive: true,
    title: 'Data Tahun 2024<br />\
    <img src="styles/legend/DataTahun2024_1_0.png" /> 3,8 - 6,6 (Sangat Rendah)<br />\
    <img src="styles/legend/DataTahun2024_1_1.png" /> 6,6 - 9,4 (Rendah)<br />\
    <img src="styles/legend/DataTahun2024_1_2.png" /> 9,4 - 12,2 (Sedang)<br />\
    <img src="styles/legend/DataTahun2024_1_3.png" /> 12,2 - 15 (Tinggi)<br />\
    <img src="styles/legend/DataTahun2024_1_4.png" /> 15 - 17,83 (Sangat Tinggi)<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_DataTahun2024_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_DataTahun2024_1];
lyr_DataTahun2024_1.set('fieldAliases', {'Kabupaten': 'Kabupaten', 'Populasi': 'Populasi', 'JP_Miskin': 'JP_Miskin', 'Persentase': 'Persentase', 'TPT': 'TPT', 'IPM': 'IPM', });
lyr_DataTahun2024_1.set('fieldImages', {'Kabupaten': 'TextEdit', 'Populasi': 'TextEdit', 'JP_Miskin': 'TextEdit', 'Persentase': 'TextEdit', 'TPT': 'TextEdit', 'IPM': 'TextEdit', });
lyr_DataTahun2024_1.set('fieldLabels', {'Kabupaten': 'inline label - always visible', 'Populasi': 'inline label - always visible', 'JP_Miskin': 'inline label - always visible', 'Persentase': 'inline label - always visible', 'TPT': 'inline label - always visible', 'IPM': 'inline label - always visible', });
lyr_DataTahun2024_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});