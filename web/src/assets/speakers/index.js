// 발표자 사진. 이 폴더에 256×256 JPG를 넣고 data.js의 photo에 파일 이름을 적는다.
const files = import.meta.glob('./*.jpg', { eager: true, import: 'default' });

export function speakerPhoto(file) {
  return file ? files[`./${file}`] : undefined;
}
