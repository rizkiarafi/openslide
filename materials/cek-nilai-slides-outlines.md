# Program Konversi Nilai Akhir Menjadi Grade

## 1. Analisa Masalah

**Deskripsi Masalah:**

Membuat program Python yang dapat menerima nama mahasiswa dan nilai akhir, kemudian mengonversi nilai tersebut menjadi grade berdasarkan rentang nilai yang telah ditentukan.

**Ketentuan:**

| Rentang Nilai | Grade |
|---|---|
| 85 – 100 | A |
| 75 – <85 | B |
| 65 – <75 | C |
| 50 – <65 | D |
| 0 – <50 | E |
| <0 | Tidak Valid |

**Tujuan Program:**
- Menerima input nama mahasiswa.
- Menerima input nilai akhir dalam bentuk angka.
- Menentukan grade berdasarkan nilai akhir.
- Menampilkan nama, nilai akhir, dan grade mahasiswa.

## 2. Input, Process, Output (IPO)

### Input
- `nama`: Nama mahasiswa (String).
- `nilai_akhir`: Nilai akhir mahasiswa (Float).

### Process
- Membandingkan nilai akhir dengan rentang nilai yang telah ditentukan.
- Menentukan grade menggunakan struktur percabangan `if`, `elif`, dan `else`.
- Menghasilkan grade sesuai kondisi nilai.

### Output
- Nama mahasiswa.
- Nilai akhir mahasiswa.
- Grade mahasiswa.

**Gambar Diagram IPO:**

[Tempatkan gambar diagram Input – Process – Output di sini]

## 3. Pseudocode

```text
BEGIN

    INPUT nama
    INPUT nilai_akhir

    IF nilai_akhir >= 85 THEN
        letter_grade = "A"
    ELSE IF nilai_akhir >= 75 THEN
        letter_grade = "B"
    ELSE IF nilai_akhir >= 65 THEN
        letter_grade = "C"
    ELSE IF nilai_akhir >= 50 THEN
        letter_grade = "D"
    ELSE IF nilai_akhir >= 0 THEN
        letter_grade = "E"
    ELSE
        DISPLAY "Nilai Tidak Valid!"
        STOP
    END IF

    DISPLAY nama
    DISPLAY nilai_akhir
    DISPLAY letter_grade

END
```

## 4. Flowchart

**Gambar Flowchart:**

[Tempatkan gambar flowchart program di sini]

Flowchart menggambarkan alur kerja program mulai dari:
1. Memulai program.
2. Memasukkan nama mahasiswa.
3. Memasukkan nilai akhir.
4. Memeriksa nilai berdasarkan kondisi percabangan.
5. Menentukan grade atau menampilkan pesan nilai tidak valid.
6. Menampilkan hasil.
7. Mengakhiri program.

## 5. Source Code

```python
# Input nama dan nilai akhir

nama = input('Masukkan nama: ')

nilai_akhir = float(input('Masukkan Nilai Akhir: '))


# Konversi nilai ke huruf

if nilai_akhir >= 85:
    letter_grade = 'A'
elif nilai_akhir >= 75:
    letter_grade = 'B'
elif nilai_akhir >= 65:
    letter_grade = 'C'
elif nilai_akhir >= 50:
    letter_grade = 'D'
elif nilai_akhir >= 0:
    letter_grade = 'E'
else:
    raise Exception('Nilai Tidak Valid!')


# Print output

print('\nNama:', nama)

print('Nilai Akhir:', nilai_akhir)

print('Grade:', letter_grade)
```

## 6. Pengujian

Pengujian dilakukan dengan memasukkan beberapa nilai berbeda untuk memastikan program menghasilkan grade yang sesuai dengan ketentuan.

### Skenario Pengujian

| No. | Nama | Nilai Akhir | Hasil yang Diharapkan |
|---|---|---:|---|
| 1 | Andi | 90 | A |
| 2 | Budi | 80 | B |
| 3 | Citra | 70 | C |
| 4 | Deni | 60 | D |
| 5 | Eka | 40 | E |
| 6 | Fajar | -5 | Nilai Tidak Valid! |

### Dokumentasi Pengujian

**Gambar Hasil Pengujian:**

[Tempatkan screenshot hasil eksekusi program di sini]

## 7. Kesimpulan

Berdasarkan proses analisis, perancangan, implementasi, dan pengujian, dapat disimpulkan bahwa:

- Program berhasil menerima input berupa nama dan nilai akhir mahasiswa.
- Struktur percabangan `if`, `elif`, dan `else` digunakan untuk menentukan grade berdasarkan rentang nilai.
- Program dapat menghasilkan grade A, B, C, D, dan E sesuai ketentuan.
- Program dapat mendeteksi nilai negatif dan menampilkan pesan kesalahan.
- Program menerapkan konsep dasar pemrograman Python, yaitu input, tipe data, operasi perbandingan, percabangan, dan output.

Dengan demikian, program dapat digunakan untuk mengonversi nilai akhir mahasiswa menjadi grade secara otomatis.