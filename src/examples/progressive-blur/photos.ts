export type Collection = 'All photos' | 'Landscapes' | 'Coasts' | 'Cities';

function photo(collection: Exclude<Collection, 'All photos'>, id: string, description: string) {
  return {
    collection,
    description,
    uri: `https://images.unsplash.com/photo-${id}?w=480&h=600&fit=crop&q=80`,
  };
}

export const PHOTOS = [
  photo('Landscapes', '1470770841072-f978cf4d019e', 'Boathouse on an alpine lake'),
  photo('Cities', '1516483638261-f4dbaf036963', 'Cliffside houses in Manarola'),
  photo('Coasts', '1505142468610-359e7d316be0', 'Surf washing onto pale sand'),
  photo('Landscapes', '1500530855697-b586d89ba3ee', 'Road through red sandstone hills'),
  photo('Cities', '1493976040374-85c8e12f0c0e', 'Kyoto pagoda at dusk'),
  photo('Landscapes', '1501854140801-50d01698950b', 'Rolling green hills'),
  photo('Coasts', '1506929562872-bb421503ef21', 'Boats anchored beside a beach'),
  photo('Cities', '1533105079780-92b9be482077', 'Whitewashed steps above the Aegean'),
  photo('Landscapes', '1519681393784-d120267933ba', 'Milky Way above a snowy mountain'),
  photo('Coasts', '1507525428034-b723cf961d3e', 'Warm sunlight on a sandy beach'),
  photo('Cities', '1540959733332-eab4deabeeaf', 'Neon signs above a Tokyo crossing'),
  photo('Coasts', '1510414842594-a61c69b5ae57', 'Waterfall above a turquoise cove'),
  photo('Landscapes', '1472396961693-142e6e269027', 'Deer grazing beneath Half Dome'),
  photo('Cities', '1523906834658-6e24ef2386f9', 'Rialto Bridge in Venice'),
  photo('Coasts', '1502680390469-be75c86b636f', 'Surfer riding a breaking wave'),
  photo('Landscapes', '1506905925346-21bda4d32df4', 'Mountain peaks above pink clouds'),
  photo('Cities', '1548013146-72479768bada', 'Taj Mahal framed by an arch'),
  photo('Coasts', '1506953823976-52e1fdc0149a', 'Palm trees over shallow water'),
  photo('Cities', '1519501025264-65ba15a82390', 'Headlights on a rainy Manhattan street'),
  photo('Landscapes', '1509316785289-025f5b846b35', 'Sandstone towers in Monument Valley'),
  photo('Coasts', '1475924156734-496f6cac6ec1', 'Purple sunset over a rocky shore'),
  photo('Cities', '1480796927426-f609979314bd', 'Bicycles outside a Japanese storefront'),
  photo('Landscapes', '1476610182048-b716b8518aae', 'Waterfall beside green cliffs'),
  photo('Coasts', '1530841377377-3ff06c0ca713', 'Blue church domes above the sea'),
  photo('Cities', '1539037116277-4db20889f2d4', 'Gran Vía in Madrid at sunset'),
  photo('Landscapes', '1491555103944-7c647fd857e6', 'Hiker facing the Matterhorn'),
  photo('Coasts', '1500375592092-40eb2168fd21', 'Sunlit crest of a wave'),
  photo('Cities', '1467269204594-9661b134dd2b', 'Timber houses on a cobbled street'),
  photo('Landscapes', '1513836279014-a89f7a76ae86', 'Looking up through tall pines'),
  photo('Coasts', '1512100356356-de1b84283e18', 'Seaplane beside a palm-lined island'),
  photo('Landscapes', '1476514525535-07fb3b4ae5f1', 'Rowboat on a mountain lake'),
  photo('Cities', '1502602898657-3e91760cbb34', 'Eiffel Tower across the Seine'),
  photo('Coasts', '1518837695005-2083093ee35b', 'Open sea at dusk'),
  photo('Landscapes', '1510312305653-8ed496efae75', 'Tent on a ridge at sunset'),
  photo('Cities', '1517935706615-2717063c2225', 'Toronto waterfront in golden light'),
  photo('Coasts', '1518509562904-e7ef99cdcc86', 'Limestone cliffs around a blue lagoon'),
];
