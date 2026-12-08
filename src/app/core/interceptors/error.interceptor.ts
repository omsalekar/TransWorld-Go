import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      snackBar.open(getMessage(error), 'Close', { duration: 4000 });
      return throwError(() => error); // let the calling code handle it too
    })
  );
};

function getMessage(error: HttpErrorResponse): string {
  switch (error.status) {
    case 0:
      return 'Cannot reach the server. Please check your connection.';
    case 400:
      return 'Invalid request. Please check your input.';
    case 401:
      return 'Please log in to continue.';
    case 403:
      return 'You do not have permission to do this.';
    case 404:
      return 'The requested item was not found.';
    default:
      return error.status >= 500
        ? 'Server error. Please try again later.'
        : 'Something went wrong. Please try again.';
  }
}