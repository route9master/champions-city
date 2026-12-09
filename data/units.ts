// 출처: 챔피언스시티 1차 브리핑북 (면적 단위 ㎡, 소수점 4자리)
export type Unit = { id: string; excl: string; supply: string; contract: string; units: number; terracePy?: string };
export type UnitGroup = { key: string; label: string; total: number; items: Unit[] };

export const unitGroups: UnitGroup[] = [
  { key: '84', label: '84㎡', total: 2534, items: [
    { id: '84A', excl: '84.9730', supply: '113.1294', contract: '169.2025', units: 313 },
    { id: '84B', excl: '84.9479', supply: '113.8204', contract: '169.8769', units: 313 },
    { id: '84C', excl: '84.9819', supply: '113.4941', contract: '169.5731', units: 536 },
    { id: '84D', excl: '84.9769', supply: '112.4279', contract: '168.5036', units: 530 },
    { id: '84E', excl: '84.9809', supply: '113.6367', contract: '169.7151', units: 306 },
    { id: '84F', excl: '84.9849', supply: '114.4645', contract: '170.5454', units: 536 },
  ] },
  { key: '103', label: '103㎡', total: 453, items: [
    { id: '103A1', excl: '103.0590', supply: '139.2236', contract: '207.2315', units: 77 },
    { id: '103A2', excl: '103.4096', supply: '138.8609', contract: '207.1002', units: 73 },
    { id: '103A3', excl: '103.7610', supply: '138.9053', contract: '207.3765', units: 73 },
    { id: '103B1', excl: '103.2718', supply: '138.7995', contract: '206.9479', units: 77 },
    { id: '103B2', excl: '103.4450', supply: '138.5959', contract: '206.8586', units: 75 },
    { id: '103B3', excl: '103.6658', supply: '138.0956', contract: '206.5039', units: 78 },
  ] },
  { key: '112', label: '112㎡', total: 131, items: [
    { id: '112A1', excl: '112.3407', supply: '150.4438', contract: '224.5767', units: 46 },
    { id: '112A2', excl: '112.8688', supply: '149.5413', contract: '224.0226', units: 43 },
    { id: '112A3', excl: '112.0837', supply: '150.1279', contract: '224.0912', units: 42 },
  ] },
  { key: '128', label: '128㎡', total: 92, items: [
    { id: '128A1', excl: '128.5318', supply: '171.6678', contract: '256.4850', units: 31 },
    { id: '128A2', excl: '128.4919', supply: '170.1408', contract: '254.9317', units: 30 },
    { id: '128A3', excl: '128.3868', supply: '171.3914', contract: '256.1130', units: 31 },
  ] },
  { key: 'PENT', label: 'PENTHOUSE', total: 6, items: [
    { id: '214A', excl: '214.6183', supply: '290.0756', contract: '431.7008', units: 1, terracePy: '26.74' },
    { id: '200B', excl: '200.4768', supply: '272.6774', contract: '404.9707', units: 1, terracePy: '28.24' },
    { id: '209C', excl: '209.5090', supply: '281.0168', contract: '419.2704', units: 1, terracePy: '36.60' },
    { id: '214D', excl: '214.8717', supply: '291.3136', contract: '433.1060', units: 1, terracePy: '31.96' },
    { id: '211E', excl: '211.8099', supply: '286.8604', contract: '426.6323', units: 1, terracePy: '27.78' },
    { id: '207F', excl: '207.9807', supply: '280.4467', contract: '417.7295', units: 1, terracePy: '30.12' },
  ] },
];
