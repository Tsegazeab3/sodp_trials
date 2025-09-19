#!/usr/bin/env python3
import math
import cv2 as cv
import numpy as np
#read picture
img = cv.imread('./New_Folder/4.png', cv.IMREAD_GRAYSCALE)
h = img.shape[0]
w = img.shape[1]


# Load image in blurscale
blur = cv.GaussianBlur(img, (7, 7), 1.4)

""" EDGE DETECTION"""

#sobel
# sobelx = cv.Sobel(blur, cv.CV_64F, 1, 0, ksize=5)  # Horizontal edges
# sobely = cv.Sobel(blur, cv.CV_64F, 0, 1, ksize=5)  # Vertical edges
# sobel_mixed = cv.magnitude(sobelx, sobely)
# sobel_final = cv.convertScaleAbs(sobel_mixed)
# print(f'sobel_edges: {len(sobel_final)}')

#laplacian
# laplacian = cv.Laplacian(blur, cv.CV_64F)
# laplacian_final = cv.convertScaleAbs(laplacian)
# print(f'laplacian_edges: {len(laplacian_final)}')

#canny
canny = cv.Canny(blur, threshold1=50, threshold2=100)
canny_final = cv.convertScaleAbs(canny)
print(f'canny_edges : {len(canny_final)}')

print('###############################################################################')

# Works for all versions
contours_info_for_canny, hierarchy_canny = cv.findContours(canny_final, cv.RETR_TREE, cv.CHAIN_APPROX_SIMPLE)
# contours_info_for_laplace, hierarchy_laplace = cv.findContours(laplacian_final, cv.RETR_TREE, cv.CHAIN_APPROX_SIMPLE)
# contours_info_for_sobel, hierarchy_sobel = cv.findContours(sobel_final, cv.RETR_TREE, cv.CHAIN_APPROX_SIMPLE)



#create black canvases 

canny_image = np.zeros((h, w), dtype=np.uint8)
# laplace_image = np.zeros((h, w), dtype=np.uint8)
# sobel_image = np.zeros((h, w),  dtype=np.uint8)

#draw the contours on blank canvas
cv.drawContours(canny_image, contours_info_for_canny, -1, 255)
# cv.drawContours(laplace_image, contours_info_for_laplace, -1, 255)
# cv.drawContours(sobel_image, contours_info_for_sobel, -1, 255)


#show the canvas
cv.imshow('canny_contours', canny_image)
# cv.imshow('laplace contours', laplace_image)
# cv.imshow('sobel contours', sobel_image)

def identify_rectangels(detailed_contour):
    polygons = cv .approxPolyDP(detailed_contour, 2, True)
    cv.drawContours(detailed_contour, polygons, -1, (255, 0, 0))
    return
identify_rectangels(canny_image)
cv.imshow('canny_contours_with_polygon', canny_image)



while True:
    if cv.waitKey(20) & 0xFF == ord('d'):
        cv.destroyAllWindows()
        break

