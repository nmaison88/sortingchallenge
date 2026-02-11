/***    
 * Sort function for determining where to route packages. 
 * 
 * @param width - The width of the package in cm
 * @param height - The height of the package in cm
 * @param length - The length of the package in cm
 * @param mass - The mass of the package in kg
 * @returns The sorting result (STANDARD, SPECIAL, REJECTED)
 */
export function sort(
  width: number,
  height: number,
  length: number,
  mass: number,
) {
  // sanitize the data if fractional for some reason
  width = Math.floor(width);
  height = Math.floor(height);
  length = Math.floor(length);
  mass = Math.floor(mass);

  let largePackage = width * height * length >= 1000000;

  if (width >= 150 || height >= 150 || length >= 150) {
    largePackage = true;
  }
  const heavyPackage = mass >= 20;

  const normalPackage = !largePackage && !heavyPackage;

  if (normalPackage) {
    return 'STANDARD';
  }
  const rejectedPackage = largePackage && heavyPackage;

  if (rejectedPackage) {
    // first check if the package is rejected, which is both large and heavy
    return 'REJECTED';
  }
  if ((heavyPackage && !largePackage) || (largePackage && !heavyPackage)) {
    // verbose check but if heavy and not large return or vice versa
    return 'SPECIAL';
  }
  return 'REJECTED';
}

if (process.env.NODE_ENV !== 'test') {
  const packages: Array<{
    width: number;
    height: number;
    length: number;
    mass: number;
  }> = [
    { width: 10, height: 20, length: 30, mass: 40 },
    { width: 40, height: 20, length: 30, mass: 10 },
    { width: 40, height: 20, length: 30, mass: 10 },
    { width: 40, height: 20, length: 30, mass: 10 },
    { width: 40, height: 20, length: 30, mass: 10 },
    { width: 40, height: 20, length: 30, mass: 10 },
    { width: 12, height: 120, length: 130, mass: 10 },
    { width: 40.5, height: 120.2, length: 150, mass: 10.4 },
    { width: 40, height: 150, length: 30, mass: 10 },
  ];
  console.log('Start Sorting', packages.length + ' packages');
  for (const test of packages) {
    console.log(sort(test.width, test.height, test.length, test.mass));
  }
  console.log('Sort Completed');
}
